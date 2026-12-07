import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';

import { Archive, ArchiveRestore, Pencil, Plus, Search, Trash2, X } from 'lucide-react';

import { FormError } from '../components/FormError';

import { FormField } from '../components/FormField';

import { supabase } from '../lib/supabase';

import {
  listarTurmas,
  listarProfessores,
  listarTurmasDosAlunos,
  criarTurma,
  atualizarTurma,
  definirEstadoArquivoTurma,
  eliminarTurma as eliminarTurmaService,
} from '../services/turmasService';

import type {
  TurmaRow,
  ProfessorRow,
} from '../services/turmasService';

type TurmaRegisto = TurmaRow;
type Professor = ProfessorRow;

interface TurmaForm {
  nome: string;
  anoClasse: string;
  curso: string;
  professorId: string;
}

type EstadoFiltro = 'ativas' | 'arquivadas' | 'todas';

const FORM_VAZIO: TurmaForm = {
  nome: '',
  anoClasse: '',
  curso: '',
  professorId: '',
};

function mensagemErro(acao: string, detalhe: string): string {
  if (
    detalhe.includes('23505') ||
    detalhe.toLocaleLowerCase('pt').includes('já existe uma turma com esse código')
  ) {
    return 'Já existe uma turma com esse código. Escolha outro código.';
  }

  if (detalhe.includes('23503')) {
    return `Não foi possível ${acao}: existem alunos associados a esta turma.`;
  }

  return `Não foi possível ${acao}. ${detalhe}`;
}

export function TurmasPage() {
  const [turmas, setTurmas] = useState<TurmaRegisto[]>([]);
  const [professores, setProfessores] = useState<Professor[]>([]);
  const [alunosPorTurma, setAlunosPorTurma] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<EstadoFiltro>('ativas');
  const [form, setForm] = useState<TurmaForm>(FORM_VAZIO);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [turmaParaEliminar, setTurmaParaEliminar] =
    useState<TurmaRegisto | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const [turmasResult, professoresResult, alunosResult] = await Promise.all([
        listarTurmas(),
        listarProfessores(),
        listarTurmasDosAlunos(),
      ]);

      const counts: Record<number, number> = {};

      for (const aluno of alunosResult) {
        if (aluno.turma_id === null) continue;
        counts[aluno.turma_id] = (counts[aluno.turma_id] ?? 0) + 1;
      }

      setTurmas(turmasResult);
      setProfessores(professoresResult);
      setAlunosPorTurma(counts);
    } catch (erro) {
      setError(
        erro instanceof Error
          ? erro.message
          : 'Não foi possível carregar os dados das turmas.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const turmasVisiveis = useMemo(() => {
    const termo = search.trim().toLocaleLowerCase('pt');

    return turmas.filter((turma) => {
      const correspondeEstado =
        filter === 'todas' ||
        (filter === 'arquivadas' ? turma.arquivada : !turma.arquivada);

      const professor =
        professores.find((item) => item.id === turma.professor_id)?.nome ?? '';

      const correspondePesquisa = [
        turma.nome,
        turma.ano_classe,
        turma.curso ?? '',
        professor,
      ].some((valor) => valor.toLocaleLowerCase('pt').includes(termo));

      return correspondeEstado && correspondePesquisa;
    });
  }, [filter, professores, search, turmas]);

  function iniciarEdicao(turma: TurmaRegisto) {
    setEditingId(turma.id);
    setForm({
      nome: turma.nome,
      anoClasse: turma.ano_classe,
      curso: turma.curso ?? '',
      professorId: turma.professor_id ?? '',
    });
    setNotice('');
    setError('');
  }

  function cancelarEdicao() {
    setEditingId(null);
    setForm(FORM_VAZIO);
    setError('');
  }

  async function guardarTurma(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) return;

    const nome = form.nome.trim();
    const anoClasse = form.anoClasse.trim();

    if (!nome || !anoClasse) {
      setError('Preencha o nome da turma e o ano/classe.');
      return;
    }

    setSaving(true);
    setError('');
    setNotice('');

    const dados = {
      nome,
      ano_classe: anoClasse,
      curso: form.curso.trim() || null,
      professor_id: form.professorId || null,
    };

    try {
      if (editingId === null) {
        await criarTurma(dados);
        setNotice('Turma criada com sucesso.');
      } else {
        await atualizarTurma(editingId, dados);
        setNotice('Turma actualizada com sucesso.');
      }

      setForm(FORM_VAZIO);
      setEditingId(null);
      await loadData();
    } catch (erro) {
      const detalhe = erro instanceof Error ? erro.message : String(erro);

      setError(
        mensagemErro(
          editingId === null ? 'criar a turma' : 'actualizar a turma',
          detalhe,
        ),
      );
    } finally {
      setSaving(false);
    }
  }

  async function alterarArquivo(turma: TurmaRegisto) {
    if (!supabase) return;

    const arquivada = !turma.arquivada;

    setError('');
    setNotice('');

    try {
      await definirEstadoArquivoTurma(turma.id, arquivada);
      setNotice(arquivada ? 'Turma arquivada.' : 'Turma reactivada.');
      await loadData();
    } catch (erro) {
      const detalhe = erro instanceof Error ? erro.message : String(erro);

      setError(
        mensagemErro(
          arquivada ? 'arquivar a turma' : 'reactivar a turma',
          detalhe,
        ),
      );
    }
  }

  function pedirConfirmacaoEliminacao(turma: TurmaRegisto) {
    if (!supabase) return;

    const quantidadeAlunos = alunosPorTurma[turma.id] ?? 0;

    if (quantidadeAlunos > 0) {
      setError(
        'Esta turma tem alunos associados. Transfira-os para outra turma antes de a eliminar.',
      );
      return;
    }

    setError('');
    setNotice('');
    setTurmaParaEliminar(turma);
  }

  async function confirmarEliminacao() {
    if (!supabase || !turmaParaEliminar || deleting) return;

    const turma = turmaParaEliminar;

    setDeleting(true);
    setError('');
    setNotice('');

    try {
      await eliminarTurmaService(turma.id);
      setNotice('Turma eliminada com sucesso.');

      if (editingId === turma.id) {
        cancelarEdicao();
      }

      setTurmaParaEliminar(null);
      await loadData();
    } catch (erro) {
      const detalhe = erro instanceof Error ? erro.message : String(erro);
      setError(mensagemErro('eliminar a turma', detalhe));
      setTurmaParaEliminar(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section aria-labelledby="turmas-title">
      <div className="card">
        <span className="badge">Módulo 2 &middot; Issue #2 (RF02)</span>
        <h1 id="turmas-title" style={{ margin: '0.6rem 0 0.35rem' }}>
          Gestão de Turmas
        </h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Crie, consulte, edite, arquive ou elimine turmas escolares.
        </p>
      </div>

      {!supabase && (
        <div className="alert alert-warning" role="status">
          Configure <code>.env</code> com as credenciais do Supabase para gerir e guardar turmas.
          O modo de demonstração local não persiste estes registos.
        </div>
      )}

      <FormError message={error} />
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>
          {editingId === null ? 'Adicionar turma' : 'Editar turma'}
        </h2>

        <form onSubmit={guardarTurma} noValidate>
          <div className="turma-form-grid">
            <FormField
              id="turma-nome"
              name="nome"
              label="Nome da turma"
              value={form.nome}
              onChange={(event) => setForm({ ...form, nome: event.target.value })}
              placeholder="Ex.: 10.ª A"
              maxLength={100}
              required
            />

            <FormField
              id="turma-ano"
              name="ano_classe"
              label="Ano / classe"
              value={form.anoClasse}
              onChange={(event) => setForm({ ...form, anoClasse: event.target.value })}
              placeholder="Ex.: 10.ª classe"
              maxLength={50}
              required
            />

            <FormField
              id="turma-curso"
              name="curso"
              label="Curso (opcional)"
              value={form.curso}
              onChange={(event) => setForm({ ...form, curso: event.target.value })}
              placeholder="Ex.: Ciências e Tecnologias"
              maxLength={100}
            />

            <div className="form-field">
              <label className="form-label" htmlFor="turma-professor">
                Professor responsável (opcional)
              </label>
              <select
                id="turma-professor"
                className="form-input"
                value={form.professorId}
                onChange={(event) => setForm({ ...form, professorId: event.target.value })}
              >
                <option value="">Sem professor associado</option>
                {professores.map((professor) => (
                  <option key={professor.id} value={professor.id}>
                    {professor.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || !supabase}
            >
              <Plus size={16} aria-hidden="true" />
              {saving
                ? 'A guardar...'
                : editingId === null
                  ? 'Criar turma'
                  : 'Guardar alterações'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={cancelarEdicao}
              >
                <X size={16} aria-hidden="true" /> Cancelar edição
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="turma-list-header">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Turmas registadas</h2>

          <div className="turma-search">
            <Search size={17} aria-hidden="true" />
            <input
              className="form-input"
              type="search"
              aria-label="Pesquisar turmas"
              placeholder="Pesquisar por turma, ano, curso ou professor"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="turma-filters" aria-label="Filtrar turmas">
          {([
            ['ativas', 'Activas'],
            ['arquivadas', 'Arquivadas'],
            ['todas', 'Todas'],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`btn ${filter === value ? 'btn-primary' : 'btn-secondary'}`}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="muted" role="status">A carregar turmas...</p>
        ) : !supabase ? (
          <p className="muted">Ligue o Supabase para consultar os registos.</p>
        ) : turmasVisiveis.length === 0 ? (
          <p className="muted">
            {search
              ? 'Não foram encontradas turmas para esta pesquisa.'
              : 'Ainda não existem turmas nesta lista.'}
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Turma</th>
                  <th scope="col">Ano / classe</th>
                  <th scope="col">Curso</th>
                  <th scope="col">Professor</th>
                  <th scope="col">Alunos</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Acções</th>
                </tr>
              </thead>

              <tbody>
                {turmasVisiveis.map((turma) => {
                  const professor = professores.find(
                    (item) => item.id === turma.professor_id,
                  );
                  const quantidadeAlunos = alunosPorTurma[turma.id] ?? 0;

                  return (
                    <tr key={turma.id}>
                      <td><strong>{turma.nome}</strong></td>
                      <td>{turma.ano_classe}</td>
                      <td>{turma.curso || '—'}</td>
                      <td>{professor?.nome ?? '—'}</td>
                      <td>{quantidadeAlunos}</td>
                      <td>
                        <span className={`status-pill${turma.arquivada ? ' archived' : ''}`}>
                          {turma.arquivada ? 'Arquivada' : 'Activa'}
                        </span>
                      </td>
                      <td>
                        <div className="turma-actions">
                          <button
                            type="button"
                            className="btn btn-secondary btn-compact"
                            onClick={() => iniciarEdicao(turma)}
                            aria-label={`Editar ${turma.nome}`}
                          >
                            <Pencil size={15} aria-hidden="true" /> Editar
                          </button>

                          <button
                            type="button"
                            className="btn btn-secondary btn-compact"
                            onClick={() => void alterarArquivo(turma)}
                            aria-label={`${turma.arquivada ? 'Reactivar' : 'Arquivar'} ${turma.nome}`}
                          >
                            {turma.arquivada
                              ? <ArchiveRestore size={15} aria-hidden="true" />
                              : <Archive size={15} aria-hidden="true" />}
                            {turma.arquivada ? 'Reactivar' : 'Arquivar'}
                          </button>

                          <button
                            type="button"
                            className="btn btn-danger btn-compact"
                            onClick={() => pedirConfirmacaoEliminacao(turma)}
                            disabled={quantidadeAlunos > 0}
                            title={
                              quantidadeAlunos > 0
                                ? 'Transfira os alunos antes de eliminar a turma.'
                                : undefined
                            }
                            aria-label={`Eliminar ${turma.nome}`}
                          >
                            <Trash2 size={15} aria-hidden="true" /> Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {turmaParaEliminar && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
          }}
        >
          <div
            className="card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmar-eliminacao-titulo"
            style={{
              width: '100%',
              maxWidth: '440px',
              backgroundColor: 'var(--card-bg, #fff)',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.25)',
            }}
          >
            <h2 id="confirmar-eliminacao-titulo" style={{ marginTop: 0 }}>
              Eliminar turma
            </h2>

            <p>
              Tem a certeza de que pretende eliminar a turma{' '}
              <strong>{turmaParaEliminar.nome}</strong>?
            </p>

            <p className="muted">Esta ação não pode ser desfeita.</p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '0.6rem',
                flexWrap: 'wrap',
                marginTop: '1.5rem',
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setTurmaParaEliminar(null)}
                disabled={deleting}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => void confirmarEliminacao()}
                disabled={deleting}
              >
                {deleting ? 'A eliminar...' : 'Eliminar turma'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
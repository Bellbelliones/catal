import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Pencil, Plus, Search, X } from 'lucide-react';
import { FormError } from '../components/FormError';
import { FormField } from '../components/FormField';
import { supabase } from '../lib/supabase';
import {
  atualizarAluno,
  criarAluno,
  pesquisarAlunos,
  type AlunoRow,
  type AtualizacaoAluno,
  type NovoAluno,
} from '../services/alunosService';
import { listarTurmas, type TurmaRow } from '../services/turmasService';

interface AlunoForm {
  nome: string;
  dataNascimento: string;
  numeroProcesso: string;
  turmaId: string;
}

const FORM_VAZIO: AlunoForm = {
  nome: '',
  dataNascimento: '',
  numeroProcesso: '',
  turmaId: '',
};

function dataApresentacao(data: string | null): string {
  if (!data) return '—';
  return new Intl.DateTimeFormat('pt-PT', { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(`${data}T00:00:00Z`),
  );
}

function nomeTurma(turma: TurmaRow): string {
  return `${turma.nome} · ${turma.ano_classe}`;
}

export function AlunosPage() {
  const [alunos, setAlunos] = useState<AlunoRow[]>([]);
  const [turmas, setTurmas] = useState<TurmaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingTurmas, setLoadingTurmas] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [turmaFilter, setTurmaFilter] = useState('todas');
  const [form, setForm] = useState<AlunoForm>(FORM_VAZIO);
  const [editingAluno, setEditingAluno] = useState<AlunoRow | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const turmasActivas = useMemo(() => turmas.filter((turma) => !turma.arquivada), [turmas]);

  useEffect(() => {
    if (!supabase) {
      setLoadingTurmas(false);
      return;
    }

    let active = true;
    void listarTurmas()
      .then((result) => {
        if (active) setTurmas(result);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Não foi possível carregar as turmas.',
          );
        }
      })
      .finally(() => {
        if (active) setLoadingTurmas(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const result = await pesquisarAlunos(search);
        if (active) setAlunos(result);
      } catch (cause: unknown) {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Não foi possível carregar os alunos.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }, search.trim() ? 250 : 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [refreshKey, search]);

  const alunosVisiveis = useMemo(
    () =>
      alunos.filter(
        (aluno) => turmaFilter === 'todas' || String(aluno.turma_id) === turmaFilter,
      ),
    [alunos, turmaFilter],
  );

  function iniciarEdicao(aluno: AlunoRow) {
    setEditingAluno(aluno);
    setForm({
      nome: aluno.nome,
      dataNascimento: aluno.data_nascimento ?? '',
      numeroProcesso: aluno.numero_processo,
      turmaId: String(aluno.turma_id),
    });
    setError('');
    setNotice('');
  }

  function cancelarEdicao() {
    setEditingAluno(null);
    setForm(FORM_VAZIO);
    setError('');
  }

  async function guardarAluno(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    const nome = form.nome.trim();
    const numeroProcesso = form.numeroProcesso.trim();
    const turmaId = Number(form.turmaId);
    if (!nome || !numeroProcesso || !form.dataNascimento || !form.turmaId) {
      setError('Preencha o nome, o número de processo, a data de nascimento e a turma.');
      return;
    }

    setSaving(true);
    setError('');
    setNotice('');

    try {
      if (editingAluno) {
        const dados: AtualizacaoAluno = {
          nome,
          data_nascimento: form.dataNascimento,
          numero_processo: numeroProcesso,
        };
        if (turmaId !== editingAluno.turma_id) {
          dados.turma_id = turmaId;
        }
        await atualizarAluno(editingAluno.id, dados);
        setNotice('Dados do aluno actualizados com sucesso.');
      } else {
        const dados: NovoAluno = {
          nome,
          data_nascimento: form.dataNascimento,
          numero_processo: numeroProcesso,
          turma_id: turmaId,
        };
        await criarAluno(dados);
        setNotice('Aluno registado com sucesso.');
      }

      setEditingAluno(null);
      setForm(FORM_VAZIO);
      setSearch('');
      setTurmaFilter('todas');
      setRefreshKey((key) => key + 1);
    } catch (cause: unknown) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Não foi possível guardar os dados do aluno.',
      );
    } finally {
      setSaving(false);
    }
  }

  const turmaEmEdicao = editingAluno
    ? turmas.find((turma) => turma.id === editingAluno.turma_id)
    : undefined;
  const turmaArquivadaEmEdicao =
    turmaEmEdicao?.arquivada && String(turmaEmEdicao.id) === form.turmaId
      ? turmaEmEdicao
      : undefined;

  return (
    <section aria-labelledby="alunos-title">
      <div className="card">
        <span className="badge">Módulo 2 &middot; Issue #3 (RF03)</span>
        <h1 id="alunos-title" style={{ margin: '0.6rem 0 0.35rem' }}>Gestão de Alunos</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Registe e actualize alunos, associe-os a turmas activas e pesquise por nome ou número de processo.
        </p>
      </div>

      {!supabase && (
        <div className="alert alert-warning" role="status">
          Configure <code>.env</code> com as credenciais do Supabase para gerir e guardar alunos.
          O modo de demonstração local não persiste estes registos.
        </div>
      )}

      <FormError message={error} />
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>
          {editingAluno ? 'Editar aluno' : 'Registar aluno'}
        </h2>
        <form onSubmit={guardarAluno} noValidate>
          <div className="alunos-form-grid">
            <FormField
              id="aluno-nome"
              name="nome"
              label="Nome completo"
              value={form.nome}
              onChange={(event) => setForm({ ...form, nome: event.target.value })}
              placeholder="Nome do aluno"
              maxLength={150}
              autoComplete="name"
              required
            />
            <FormField
              id="aluno-processo"
              name="numero_processo"
              label="Número de processo"
              value={form.numeroProcesso}
              onChange={(event) => setForm({ ...form, numeroProcesso: event.target.value })}
              placeholder="Ex.: ALU-2026-001"
              maxLength={50}
              required
            />
            <FormField
              id="aluno-nascimento"
              name="data_nascimento"
              label="Data de nascimento"
              type="date"
              value={form.dataNascimento}
              onChange={(event) => setForm({ ...form, dataNascimento: event.target.value })}
              max={new Date().toISOString().slice(0, 10)}
              required
            />
            <div className="form-field">
              <label className="form-label" htmlFor="aluno-turma">Turma activa</label>
              <select
                id="aluno-turma"
                name="turma_id"
                className="form-input"
                value={form.turmaId}
                onChange={(event) => setForm({ ...form, turmaId: event.target.value })}
                required
                disabled={loadingTurmas || (!turmasActivas.length && !turmaArquivadaEmEdicao)}
              >
                <option value="">
                  {loadingTurmas ? 'A carregar turmas...' : 'Seleccione uma turma'}
                </option>
                {turmaArquivadaEmEdicao && (
                  <option value={turmaArquivadaEmEdicao.id}>
                    {nomeTurma(turmaArquivadaEmEdicao)} (arquivada — actual)
                  </option>
                )}
                {turmasActivas.map((turma) => (
                  <option key={turma.id} value={turma.id}>{nomeTurma(turma)}</option>
                ))}
              </select>
              {!loadingTurmas && turmasActivas.length === 0 && !turmaArquivadaEmEdicao && (
                <small className="form-help">Crie ou reactive uma turma antes de registar alunos.</small>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || !supabase || loadingTurmas || (!turmasActivas.length && !turmaArquivadaEmEdicao)}
            >
              <Plus size={16} aria-hidden="true" />
              {saving ? 'A guardar...' : editingAluno ? 'Guardar alterações' : 'Registar aluno'}
            </button>
            {editingAluno && (
              <button type="button" className="btn btn-secondary" onClick={cancelarEdicao}>
                <X size={16} aria-hidden="true" /> Cancelar edição
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="alunos-toolbar">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Alunos registados ({alunosVisiveis.length})</h2>
          <div className="alunos-search">
            <Search size={17} aria-hidden="true" />
            <input
              className="form-input"
              type="search"
              aria-label="Pesquisar por nome ou número de processo"
              placeholder="Pesquisar por nome ou nº de processo"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select
            className="form-input alunos-turma-filter"
            aria-label="Filtrar por turma"
            value={turmaFilter}
            onChange={(event) => setTurmaFilter(event.target.value)}
          >
            <option value="todas">Todas as turmas</option>
            {turmas.map((turma) => (
              <option key={turma.id} value={turma.id}>
                {nomeTurma(turma)}{turma.arquivada ? ' (arquivada)' : ''}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="muted" role="status">A carregar alunos...</p>
        ) : !supabase ? (
          <p className="muted">Ligue o Supabase para consultar os registos.</p>
        ) : alunosVisiveis.length === 0 ? (
          <p className="muted">
            {search.trim() || turmaFilter !== 'todas'
              ? 'Não foram encontrados alunos para estes filtros.'
              : 'Ainda não existem alunos registados.'}
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Nome</th>
                  <th scope="col">N.º de processo</th>
                  <th scope="col">Data de nascimento</th>
                  <th scope="col">Turma</th>
                  <th scope="col">Acções</th>
                </tr>
              </thead>
              <tbody>
                {alunosVisiveis.map((aluno) => {
                  const turma = turmas.find((item) => item.id === aluno.turma_id);
                  return (
                    <tr key={aluno.id}>
                      <td><strong>{aluno.nome}</strong></td>
                      <td>{aluno.numero_processo}</td>
                      <td>{dataApresentacao(aluno.data_nascimento)}</td>
                      <td>
                        {turma
                          ? `${nomeTurma(turma)}${turma.arquivada ? ' (arquivada)' : ''}`
                          : 'Turma indisponível'}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-secondary btn-compact"
                          onClick={() => iniciarEdicao(aluno)}
                          aria-label={`Editar ${aluno.nome}`}
                        >
                          <Pencil size={15} aria-hidden="true" /> Editar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

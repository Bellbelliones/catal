import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { FormError } from '../components/FormError';
import { FormField } from '../components/FormField';
import { supabase } from '../lib/supabase';
import {
  atualizarEstadoMedida,
  criarMedida,
  ESTADOS_MEDIDA,
  listarDadosMedidas,
  type AlunoOcorrenciaMedida,
  type EstadoMedida,
  type MedidaRow,
} from '../services/medidasService';

interface MedidaForm {
  ocorrenciaId: string;
  alunoOcorrenciaId: string;
  descricao: string;
  data: string;
  estado: EstadoMedida;
}

const FORM_VAZIO: MedidaForm = {
  ocorrenciaId: '',
  alunoOcorrenciaId: '',
  descricao: '',
  data: new Date().toISOString().slice(0, 10),
  estado: 'aplicada',
};

function dataApresentacao(data: string): string {
  return new Intl.DateTimeFormat('pt-PT', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(`${data}T00:00:00Z`));
}

function estadoLabel(estado: EstadoMedida): string {
  if (estado === 'em cumprimento') return 'Em cumprimento';
  return estado.charAt(0).toUpperCase() + estado.slice(1);
}

export function MedidasPage() {
  const [associacoes, setAssociacoes] = useState<AlunoOcorrenciaMedida[]>([]);
  const [medidas, setMedidas] = useState<MedidaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingStatusId, setSavingStatusId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [filterAlunoId, setFilterAlunoId] = useState('todos');
  const [form, setForm] = useState<MedidaForm>(FORM_VAZIO);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    void listarDadosMedidas()
      .then((dados) => {
        if (active) {
          setAssociacoes(dados.associacoes);
          setMedidas(dados.medidas);
        }
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Não foi possível carregar as medidas.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const ocorrencias = useMemo(() => {
    const porId = new Map<number, AlunoOcorrenciaMedida>();
    for (const associacao of associacoes) {
      if (!porId.has(associacao.ocorrencia_id)) {
        porId.set(associacao.ocorrencia_id, associacao);
      }
    }
    return [...porId.values()];
  }, [associacoes]);

  const alunosDaOcorrencia = useMemo(
    () => associacoes.filter((item) => String(item.ocorrencia_id) === form.ocorrenciaId),
    [associacoes, form.ocorrenciaId],
  );

  const alunosComMedidas = useMemo(() => {
    const porId = new Map<number, string>();
    for (const medida of medidas) {
      const associacao = associacoes.find(
        (item) => item.id === medida.aluno_ocorrencia_id,
      );
      if (associacao) porId.set(associacao.aluno_id, medida.aluno_nome);
    }
    return [...porId.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [associacoes, medidas]);

  const medidasVisiveis = useMemo(
    () =>
      medidas.filter((medida) => {
        if (filterAlunoId === 'todos') return true;
        const associacao = associacoes.find(
          (item) => item.id === medida.aluno_ocorrencia_id,
        );
        return String(associacao?.aluno_id) === filterAlunoId;
      }),
    [associacoes, filterAlunoId, medidas],
  );

  function alterarOcorrencia(ocorrenciaId: string) {
    setForm({ ...form, ocorrenciaId, alunoOcorrenciaId: '' });
  }

  async function guardarMedida(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setNotice('');
    if (!form.ocorrenciaId || !form.alunoOcorrenciaId || !form.descricao.trim() || !form.data) {
      setError('Preencha a ocorrência, o aluno, a descrição, a data e o estado.');
      return;
    }

    setSaving(true);
    try {
      await criarMedida({
        alunoOcorrenciaId: Number(form.alunoOcorrenciaId),
        descricao: form.descricao,
        data: form.data,
        estado: form.estado,
      });
      setForm({ ...FORM_VAZIO, data: new Date().toISOString().slice(0, 10) });
      setNotice('Medida registada com sucesso.');
      setRefreshKey((key) => key + 1);
    } catch (cause: unknown) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Não foi possível registar a medida.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function alterarEstado(medida: MedidaRow, estado: EstadoMedida) {
    setError('');
    setNotice('');
    setSavingStatusId(medida.id);
    try {
      await atualizarEstadoMedida(medida.id, estado);
      setMedidas((current) =>
        current.map((item) => item.id === medida.id ? { ...item, estado } : item),
      );
      setNotice('Estado da medida actualizado com sucesso.');
    } catch (cause: unknown) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Não foi possível actualizar o estado da medida.',
      );
    } finally {
      setSavingStatusId(null);
    }
  }

  return (
    <section aria-labelledby="medidas-title">
      <div className="card">
        <span className="badge">Módulo 4 &middot; Issue #6 (RF07)</span>
        <h1 id="medidas-title" style={{ margin: '0.6rem 0 0.35rem' }}>
          Registo de Medidas Aplicadas
        </h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Registe decisões disciplinares por aluno e acompanhe o estado das medidas associadas a cada ocorrência.
        </p>
      </div>

      {!supabase && (
        <div className="alert alert-warning" role="status">
          Configure <code>.env</code> com as credenciais do Supabase para consultar e guardar medidas.
        </div>
      )}

      <FormError message={error} />
      {notice && <div className="alert alert-success" role="status">{notice}</div>}

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>Registar medida</h2>
        {supabase && !loading && associacoes.length === 0 ? (
          <p className="muted">
            Não existem alunos associados a ocorrências disponíveis. Registe primeiro uma ocorrência com pelo menos um aluno envolvido.
          </p>
        ) : (
          <form onSubmit={guardarMedida} noValidate>
            <div className="alunos-form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="medida-ocorrencia">Ocorrência</label>
                <select
                  id="medida-ocorrencia"
                  className="form-input"
                  value={form.ocorrenciaId}
                  onChange={(event) => alterarOcorrencia(event.target.value)}
                  required
                  disabled={!supabase || loading || ocorrencias.length === 0}
                >
                  <option value="">Seleccione uma ocorrência</option>
                  {ocorrencias.map((ocorrencia) => (
                    <option key={ocorrencia.ocorrencia_id} value={ocorrencia.ocorrencia_id}>
                      {dataApresentacao(ocorrencia.ocorrencia_data)} · {ocorrencia.ocorrencia_tipo} — {ocorrencia.ocorrencia_local}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="medida-aluno">Aluno envolvido</label>
                <select
                  id="medida-aluno"
                  className="form-input"
                  value={form.alunoOcorrenciaId}
                  onChange={(event) => setForm({ ...form, alunoOcorrenciaId: event.target.value })}
                  required
                  disabled={!form.ocorrenciaId}
                >
                  <option value="">Seleccione um aluno</option>
                  {alunosDaOcorrencia.map((associacao) => (
                    <option key={associacao.id} value={associacao.id}>
                      {associacao.aluno_nome} · {associacao.numero_processo}
                    </option>
                  ))}
                </select>
              </div>

              <FormField
                id="medida-descricao"
                name="descricao"
                label="Descrição da medida"
                value={form.descricao}
                onChange={(event) => setForm({ ...form, descricao: event.target.value })}
                placeholder="Descreva a medida aplicada"
                maxLength={1000}
                required
              />
              <FormField
                id="medida-data"
                name="data"
                label="Data"
                type="date"
                value={form.data}
                onChange={(event) => setForm({ ...form, data: event.target.value })}
                required
              />
              <div className="form-field">
                <label className="form-label" htmlFor="medida-estado">Estado</label>
                <select
                  id="medida-estado"
                  name="estado"
                  className="form-input"
                  value={form.estado}
                  onChange={(event) => {
                    const estado = ESTADOS_MEDIDA.find(
                      (item) => item === event.target.value,
                    );
                    if (estado) setForm({ ...form, estado });
                  }}
                  required
                >
                  {ESTADOS_MEDIDA.map((estado) => (
                    <option key={estado} value={estado}>{estadoLabel(estado)}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || !supabase || loading || associacoes.length === 0}
            >
              <Plus size={16} aria-hidden="true" />
              {saving ? 'A guardar...' : 'Registar medida'}
            </button>
          </form>
        )}
      </div>

      <div className="card">
        <div className="alunos-toolbar">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
            Medidas registadas ({medidasVisiveis.length})
          </h2>
          <select
            className="form-input alunos-turma-filter"
            aria-label="Filtrar medidas por aluno"
            value={filterAlunoId}
            onChange={(event) => setFilterAlunoId(event.target.value)}
            disabled={!alunosComMedidas.length}
          >
            <option value="todos">Todos os alunos</option>
            {alunosComMedidas.map(([alunoId, nome]) => (
              <option key={alunoId} value={alunoId}>{nome}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="muted" role="status">A carregar medidas...</p>
        ) : !supabase ? (
          <p className="muted">Ligue o Supabase para consultar os registos.</p>
        ) : medidasVisiveis.length === 0 ? (
          <p className="muted">
            {filterAlunoId === 'todos'
              ? 'Ainda não existem medidas registadas.'
              : 'Este aluno ainda não tem medidas registadas.'}
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Aluno</th>
                  <th scope="col">Ocorrência</th>
                  <th scope="col">Descrição</th>
                  <th scope="col">Data</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {medidasVisiveis.map((medida) => (
                  <tr key={medida.id}>
                    <td>
                      <strong>{medida.aluno_nome}</strong>
                      <br />
                      <span className="muted">{medida.numero_processo}</span>
                    </td>
                    <td>#{medida.ocorrencia_id} · {medida.ocorrencia_tipo}</td>
                    <td>{medida.descricao}</td>
                    <td>{dataApresentacao(medida.data)}</td>
                    <td>
                      <select
                        className="form-input"
                        aria-label={`Estado da medida de ${medida.aluno_nome}`}
                        value={medida.estado}
                        onChange={(event) => {
                          const estado = ESTADOS_MEDIDA.find(
                            (item) => item === event.target.value,
                          );
                          if (estado) void alterarEstado(medida, estado);
                        }}
                        disabled={savingStatusId === medida.id}
                      >
                        {ESTADOS_MEDIDA.map((estado) => (
                          <option key={estado} value={estado}>{estadoLabel(estado)}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

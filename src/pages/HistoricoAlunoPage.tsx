import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  ClipboardList,
  Clock,
  FileText,
  MapPin,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { FormError } from '../components/FormError';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import {
  consultarHistoricoAluno,
  listarAlunosParaHistorico,
  type AlunoResumoHistorico,
  type EstadoMedida,
  type HistoricoAlunoCompleto,
  type OcorrenciaHistorico,
  type PapelParticipante,
} from '../services/historicoService';
import type { TurmaRow } from '../services/turmasService';

type FiltroMedidas = 'todas' | 'pendentes' | 'cumpridas' | 'sem_medidas';

const ESTADO_MEDIDA_LABEL: Record<EstadoMedida, string> = {
  aplicada: 'Aplicada',
  'em cumprimento': 'Em cumprimento',
  cumprida: 'Cumprida',
};

const ESTADO_MEDIDA_CLASSE: Record<EstadoMedida, string> = {
  aplicada: 'historico-estado historico-estado-aplicada',
  'em cumprimento': 'historico-estado historico-estado-curso',
  cumprida: 'historico-estado historico-estado-cumprida',
};

const PAPEL_LABEL: Record<PapelParticipante, string> = {
  testemunha: 'Testemunha',
  interveniente: 'Interveniente',
};

function formatarData(valor: string | null | undefined): string {
  if (!valor) return '—';
  const partes = valor.split('-');
  if (partes.length === 3) {
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }
  return valor;
}

function formatarHora(valor: string | null | undefined): string | null {
  if (!valor) return null;
  const partes = valor.split(':');
  if (partes.length >= 2) {
    return `${partes[0]}:${partes[1]}`;
  }
  return valor;
}

function formatarTurma(turma: TurmaRow | null): string {
  if (!turma) return 'Sem turma associada';
  const partes = [turma.nome, turma.ano_classe, turma.curso].filter(Boolean);
  return partes.join(' · ');
}

function extrairMensagemErro(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message.trim()) {
    return err.message;
  }
  return fallback;
}

export function HistoricoAlunoPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  // Pesquisa e filtro da lista de alunos
  const [termoInput, setTermoInput] = useState('');
  const [termoDebounced, setTermoDebounced] = useState('');
  const [turmaFiltro, setTurmaFiltro] = useState<string>('');
  const [alunos, setAlunos] = useState<AlunoResumoHistorico[]>([]);
  const [turmas, setTurmas] = useState<TurmaRow[]>([]);
  const [carregandoLista, setCarregandoLista] = useState(false);
  const [erroLista, setErroLista] = useState('');

  // Aluno seleccionado e respectivo histórico completo
  const alunoIdInicial = useMemo(() => {
    const raw = searchParams.get('alunoId');
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [searchParams]);

  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState<number | null>(alunoIdInicial);
  const [historico, setHistorico] = useState<HistoricoAlunoCompleto | null>(null);
  const [carregandoHistorico, setCarregandoHistorico] = useState(false);
  const [erroHistorico, setErroHistorico] = useState('');

  // Filtros locais sobre as ocorrências carregadas do aluno
  const [filtroTipo, setFiltroTipo] = useState<string>('');
  const [filtroMedidas, setFiltroMedidas] = useState<FiltroMedidas>('todas');

  // Sincronizar selecção caso o parâmetro ?alunoId= mude externamente
  useEffect(() => {
    if (alunoIdInicial !== null && alunoIdInicial !== alunoSelecionadoId) {
      setAlunoSelecionadoId(alunoIdInicial);
    }
  }, [alunoIdInicial, alunoSelecionadoId]);

  // Debounce leve na pesquisa de alunos para evitar chamadas excessivas
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTermoDebounced(termoInput.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [termoInput]);

  // Carregar lista de alunos e turmas (respeitando RLS do perfil autenticado)
  const carregarListaAlunos = useCallback(async () => {
    if (!supabase) return;
    setCarregandoLista(true);
    setErroLista('');
    try {
      const turmaIdNumerico = turmaFiltro ? Number(turmaFiltro) : undefined;
      const resultado = await listarAlunosParaHistorico(termoDebounced, turmaIdNumerico);
      setAlunos(resultado.alunos);
      setTurmas(resultado.turmas);
    } catch (err) {
      setErroLista(
        extrairMensagemErro(err, 'Não foi possível carregar a lista de alunos.'),
      );
    } finally {
      setCarregandoLista(false);
    }
  }, [termoDebounced, turmaFiltro]);

  useEffect(() => {
    void carregarListaAlunos();
  }, [carregarListaAlunos]);

  // Carregar histórico completo do aluno seleccionado
  const carregarHistorico = useCallback(async (alunoId: number) => {
    if (!supabase) return;
    setCarregandoHistorico(true);
    setErroHistorico('');
    try {
      const dados = await consultarHistoricoAluno(alunoId);
      setHistorico(dados);
    } catch (err) {
      setHistorico(null);
      setErroHistorico(
        extrairMensagemErro(err, 'Não foi possível carregar o histórico do aluno.'),
      );
    } finally {
      setCarregandoHistorico(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    if (alunoSelecionadoId === null) {
      setHistorico(null);
      setErroHistorico('');
      return;
    }

    let cancelado = false;
    setCarregandoHistorico(true);
    setErroHistorico('');
    setFiltroTipo('');
    setFiltroMedidas('todas');

    consultarHistoricoAluno(alunoSelecionadoId)
      .then((dados) => {
        if (!cancelado) {
          setHistorico(dados);
        }
      })
      .catch((err) => {
        if (!cancelado) {
          setHistorico(null);
          setErroHistorico(
            extrairMensagemErro(err, 'Não foi possível carregar o histórico do aluno.'),
          );
        }
      })
      .finally(() => {
        if (!cancelado) {
          setCarregandoHistorico(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, [alunoSelecionadoId]);

  function selecionarAluno(alunoId: number) {
    setAlunoSelecionadoId(alunoId);
    setSearchParams({ alunoId: String(alunoId) }, { replace: true });
  }

  // Tipos únicos de ocorrência do aluno actual para o filtro local
  const tiposDisponiveis = useMemo(() => {
    if (!historico) return [];
    const conjunto = new Set(historico.ocorrencias.map((o) => o.tipo));
    return [...conjunto].sort((a, b) => a.localeCompare(b, 'pt'));
  }, [historico]);

  // Aplicar filtros locais às ocorrências carregadas
  const ocorrenciasFiltradas = useMemo<OcorrenciaHistorico[]>(() => {
    if (!historico) return [];
    return historico.ocorrencias.filter((oc) => {
      if (filtroTipo && oc.tipo !== filtroTipo) {
        return false;
      }
      if (filtroMedidas === 'pendentes') {
        return oc.medidas.some(
          (m) => m.estado === 'aplicada' || m.estado === 'em cumprimento',
        );
      }
      if (filtroMedidas === 'cumpridas') {
        return (
          oc.medidas.length > 0 && oc.medidas.every((m) => m.estado === 'cumprida')
        );
      }
      if (filtroMedidas === 'sem_medidas') {
        return oc.medidas.length === 0;
      }
      return true;
    });
  }, [historico, filtroTipo, filtroMedidas]);

  const semSupabase = !supabase;

  return (
    <div className="historico-page">
      <section className="card historico-header-card" aria-labelledby="historico-title">
        <div className="historico-header-top">
          <div>
            <span className="badge">Módulo 5 &middot; RF08</span>
            <h1 id="historico-title" style={{ margin: '0.5rem 0 0.25rem' }}>
              Histórico Individual do Aluno
            </h1>
            <p className="muted" style={{ margin: 0 }}>
              Pesquise um aluno por nome ou número de processo para consultar todas as
              ocorrências, participantes e medidas aplicadas por ordem cronológica.
            </p>
          </div>
          {historico && (
            <div className="historico-header-actions">
              <button
                type="button"
                className="btn btn-secondary btn-compact"
                onClick={() => {
                  if (alunoSelecionadoId !== null) {
                    void carregarHistorico(alunoSelecionadoId);
                  }
                }}
                disabled={carregandoHistorico}
              >
                <RefreshCw size={15} aria-hidden="true" />
                Actualizar
              </button>
              <button
                type="button"
                className="btn btn-primary btn-compact"
                onClick={() => window.print()}
              >
                <Printer size={15} aria-hidden="true" />
                Imprimir
              </button>
            </div>
          )}
        </div>

        {user?.perfil === 'professor' && (
          <p className="historico-role-note">
            A mostrar apenas alunos das turmas atribuídas ao seu perfil de Professor.
          </p>
        )}

        {semSupabase && (
          <div className="alert alert-warning" role="status" style={{ marginTop: '0.9rem' }}>
            Supabase não está configurado neste ambiente (modo de demonstração offline).
            Configure o ficheiro <code>.env</code> para consultar o histórico real na base
            de dados.
          </div>
        )}
      </section>

      {!semSupabase && (
        <div className="historico-layout">
          {/* Coluna lateral: pesquisa e selecção de aluno */}
          <aside className="card historico-sidebar" aria-label="Selecção de aluno">
            <h2 className="historico-section-title">
              <Search size={18} aria-hidden="true" />
              Seleccionar Aluno
            </h2>

            <div className="historico-search-controls">
              <div className="form-field">
                <label htmlFor="historico-pesquisa">Nome ou n.º de processo</label>
                <input
                  id="historico-pesquisa"
                  type="search"
                  placeholder="Ex.: Aluno Fictício ou 2026-001"
                  value={termoInput}
                  onChange={(e) => setTermoInput(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="historico-turma">Filtrar por turma</label>
                <select
                  id="historico-turma"
                  value={turmaFiltro}
                  onChange={(e) => setTurmaFiltro(e.target.value)}
                >
                  <option value="">Todas as turmas</option>
                  {turmas.map((turma) => (
                    <option key={turma.id} value={String(turma.id)}>
                      {turma.nome} ({turma.ano_classe})
                      {turma.arquivada ? ' [Arquivada]' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="historico-list-meta">
              <span className="muted">
                {carregandoLista
                  ? 'A carregar alunos...'
                  : `${alunos.length} ${alunos.length === 1 ? 'aluno encontrado' : 'alunos encontrados'}`}
              </span>
              {(termoInput || turmaFiltro) && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => {
                    setTermoInput('');
                    setTurmaFiltro('');
                  }}
                >
                  Limpar filtros
                </button>
              )}
            </div>

            <FormError message={erroLista} />

            {!carregandoLista && !erroLista && alunos.length === 0 ? (
              <p className="historico-empty-box">
                Nenhum aluno corresponde aos critérios de pesquisa.
              </p>
            ) : (
              <ul className="historico-aluno-list" aria-label="Lista de alunos">
                {alunos.map(({ aluno, turma }) => {
                  const selecionado = aluno.id === alunoSelecionadoId;
                  return (
                    <li key={aluno.id}>
                      <button
                        type="button"
                        className={`historico-aluno-btn${selecionado ? ' active' : ''}`}
                        aria-pressed={selecionado}
                        onClick={() => selecionarAluno(aluno.id)}
                      >
                        <span className="historico-aluno-nome">{aluno.nome}</span>
                        <span className="historico-aluno-sub">
                          <span>Proc. {aluno.numero_processo}</span>
                          <span>&middot;</span>
                          <span>{turma ? turma.nome : 'Sem turma'}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>

          {/* Painel principal: ficha do aluno, KPIs e linha temporal */}
          <section
            className="historico-main"
            aria-live="polite"
            aria-busy={carregandoHistorico}
          >
            {alunoSelecionadoId === null && (
              <div className="card historico-placeholder">
                <User size={36} className="historico-placeholder-icon" aria-hidden="true" />
                <h2>Nenhum aluno seleccionado</h2>
                <p className="muted">
                  Escolha um aluno na lista à esquerda para visualizar o resumo
                  disciplinar e o histórico completo de ocorrências e medidas.
                </p>
              </div>
            )}

            {alunoSelecionadoId !== null && carregandoHistorico && (
              <div className="card historico-placeholder" role="status">
                <p className="muted">A carregar histórico do aluno...</p>
              </div>
            )}

            {alunoSelecionadoId !== null && !carregandoHistorico && erroHistorico && (
              <div className="card">
                <FormError message={erroHistorico} />
                <button
                  type="button"
                  className="btn btn-secondary btn-compact"
                  style={{ marginTop: '0.75rem' }}
                  onClick={() => void carregarHistorico(alunoSelecionadoId)}
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {alunoSelecionadoId !== null &&
              !carregandoHistorico &&
              !erroHistorico &&
              historico && (
                <>
                  {/* Ficha resumida do aluno */}
                  <article className="card historico-profile-card">
                    <div className="historico-profile-header">
                      <div>
                        <h2 className="historico-profile-name">
                          {historico.aluno.nome}
                        </h2>
                        <div className="historico-profile-meta">
                          <span>
                            <strong>N.º Processo:</strong> {historico.aluno.numero_processo}
                          </span>
                          <span>
                            <strong>Nascimento:</strong>{' '}
                            {formatarData(historico.aluno.data_nascimento)}
                          </span>
                          <span>
                            <strong>Turma:</strong> {formatarTurma(historico.turma)}
                          </span>
                        </div>
                      </div>
                      {historico.turma?.arquivada && (
                        <span className="status-pill archived">Turma arquivada</span>
                      )}
                    </div>

                    {/* Cartões de resumo quantitativo */}
                    <div
                      className="historico-kpi-grid"
                      aria-label="Resumo quantitativo do histórico"
                    >
                      <div className="historico-kpi">
                        <span className="historico-kpi-value">
                          {historico.resumo.total_ocorrencias}
                        </span>
                        <span className="historico-kpi-label">Ocorrências</span>
                      </div>
                      <div className="historico-kpi">
                        <span className="historico-kpi-value">
                          {historico.resumo.total_medidas}
                        </span>
                        <span className="historico-kpi-label">Medidas totais</span>
                      </div>
                      <div className="historico-kpi historico-kpi-aplicada">
                        <span className="historico-kpi-value">
                          {historico.resumo.medidas_aplicadas}
                        </span>
                        <span className="historico-kpi-label">Aplicadas</span>
                      </div>
                      <div className="historico-kpi historico-kpi-curso">
                        <span className="historico-kpi-value">
                          {historico.resumo.medidas_em_cumprimento}
                        </span>
                        <span className="historico-kpi-label">Em cumprimento</span>
                      </div>
                      <div className="historico-kpi historico-kpi-cumprida">
                        <span className="historico-kpi-value">
                          {historico.resumo.medidas_cumpridas}
                        </span>
                        <span className="historico-kpi-label">Cumpridas</span>
                      </div>
                    </div>
                  </article>

                  {/* Secção cronológica de ocorrências */}
                  <section className="card" aria-labelledby="historico-timeline-title">
                    <div className="historico-timeline-header">
                      <div>
                        <h3 id="historico-timeline-title" className="historico-section-title">
                          <ClipboardList size={18} aria-hidden="true" />
                          Cronologia de Ocorrências
                        </h3>
                        <p className="muted" style={{ margin: '0.15rem 0 0', fontSize: '0.86rem' }}>
                          Ordenadas da mais recente para a mais antiga.
                        </p>
                      </div>

                      {historico.ocorrencias.length > 0 && (
                        <div className="historico-timeline-filters">
                          <select
                            aria-label="Filtrar ocorrências por tipo"
                            value={filtroTipo}
                            onChange={(e) => setFiltroTipo(e.target.value)}
                          >
                            <option value="">Todos os tipos</option>
                            {tiposDisponiveis.map((tipo) => (
                              <option key={tipo} value={tipo}>
                                {tipo}
                              </option>
                            ))}
                          </select>

                          <select
                            aria-label="Filtrar ocorrências por estado das medidas"
                            value={filtroMedidas}
                            onChange={(e) =>
                              setFiltroMedidas(e.target.value as FiltroMedidas)
                            }
                          >
                            <option value="todas">Todas as ocorrências</option>
                            <option value="pendentes">Com medidas pendentes</option>
                            <option value="cumpridas">Medidas todas cumpridas</option>
                            <option value="sem_medidas">Sem medidas registadas</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {historico.ocorrencias.length === 0 ? (
                      <div className="historico-empty-box">
                        <FileText size={24} aria-hidden="true" />
                        <p style={{ margin: '0.4rem 0 0' }}>
                          Este aluno não possui ocorrências registadas até ao momento.
                        </p>
                      </div>
                    ) : ocorrenciasFiltradas.length === 0 ? (
                      <div className="historico-empty-box">
                        <p style={{ margin: 0 }}>
                          Nenhuma ocorrência corresponde aos filtros seleccionados.
                        </p>
                        <button
                          type="button"
                          className="btn-link"
                          style={{ marginTop: '0.4rem' }}
                          onClick={() => {
                            setFiltroTipo('');
                            setFiltroMedidas('todas');
                          }}
                        >
                          Repor filtros
                        </button>
                      </div>
                    ) : (
                      <ol className="historico-timeline">
                        {ocorrenciasFiltradas.map((ocorrencia) => {
                          const horaFormatada = formatarHora(ocorrencia.hora);
                          return (
                            <li key={ocorrencia.id} className="historico-item">
                              <div className="historico-item-top">
                                <div className="historico-item-meta">
                                  <span className="historico-meta-chip">
                                    <Calendar size={14} aria-hidden="true" />
                                    {formatarData(ocorrencia.data)}
                                  </span>
                                  {horaFormatada && (
                                    <span className="historico-meta-chip">
                                      <Clock size={14} aria-hidden="true" />
                                      {horaFormatada}
                                    </span>
                                  )}
                                  <span className="historico-meta-chip">
                                    <MapPin size={14} aria-hidden="true" />
                                    {ocorrencia.local}
                                  </span>
                                </div>
                                <span className="badge">{ocorrencia.tipo}</span>
                              </div>

                              <p className="historico-item-desc">{ocorrencia.descricao}</p>

                              <p className="historico-item-autor">
                                Registada por{' '}
                                <strong>{ocorrencia.registada_por_nome}</strong>
                              </p>

                              {/* Outros alunos envolvidos na mesma ocorrência */}
                              {ocorrencia.outros_alunos.length > 0 && (
                                <div className="historico-subblock">
                                  <span className="historico-subblock-label">
                                    <Users size={14} aria-hidden="true" />
                                    Outros alunos envolvidos:
                                  </span>
                                  <div className="historico-chip-list">
                                    {ocorrencia.outros_alunos.map((outro) => (
                                      <button
                                        key={outro.id}
                                        type="button"
                                        className="historico-aluno-chip"
                                        title={`Consultar histórico de ${outro.nome}`}
                                        onClick={() => selecionarAluno(outro.id)}
                                      >
                                        {outro.nome} ({outro.numero_processo})
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Testemunhas e intervenientes */}
                              {ocorrencia.participantes.length > 0 && (
                                <div className="historico-subblock">
                                  <span className="historico-subblock-label">
                                    <ShieldCheck size={14} aria-hidden="true" />
                                    Testemunhas e intervenientes:
                                  </span>
                                  <ul className="historico-part-list">
                                    {ocorrencia.participantes.map((part) => (
                                      <li key={part.id} className="historico-part-item">
                                        <span>{part.nome}</span>
                                        <span className="historico-papel-tag">
                                          {PAPEL_LABEL[part.papel]}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Medidas aplicadas ao aluno */}
                              <div className="historico-medidas-box">
                                <h4 className="historico-medidas-title">
                                  Medidas aplicadas ({ocorrencia.medidas.length})
                                </h4>
                                {ocorrencia.medidas.length === 0 ? (
                                  <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                                    Sem medidas registadas para este aluno nesta ocorrência.
                                  </p>
                                ) : (
                                  <ul className="historico-medidas-list">
                                    {ocorrencia.medidas.map((medida) => (
                                      <li key={medida.id} className="historico-medida-row">
                                        <div className="historico-medida-info">
                                          <span className="historico-medida-desc">
                                            {medida.descricao}
                                          </span>
                                          <span className="historico-medida-data">
                                            Data: {formatarData(medida.data)}
                                          </span>
                                        </div>
                                        <span className={ESTADO_MEDIDA_CLASSE[medida.estado]}>
                                          {ESTADO_MEDIDA_LABEL[medida.estado]}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    )}
                  </section>
                </>
              )}
          </section>
        </div>
      )}
    </div>
  );
}


import { useState, type FormEvent } from 'react';
import { BarChart3, CalendarDays, FileText, Search } from 'lucide-react';

import { FormError } from '../components/FormError';
import {
  gerarRelatorioOcorrenciasPorTurma,
  type RelatorioOcorrenciasPorTurma,
} from '../services/relatoriosService';

function formatarData(data: string | null): string {
  if (!data) return 'Não definido';

  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function RelatorioTurmasPage() {
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const [relatorio, setRelatorio] =
    useState<RelatorioOcorrenciasPorTurma | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function gerarRelatorio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError('');
    setNotice('');
    setLoading(true);

    try {
      const resultado = await gerarRelatorioOcorrenciasPorTurma({
        dataInicio: dataInicio || undefined,
        dataFim: dataFim || undefined,
      });

      setRelatorio(resultado);

      if (resultado.turmas.length === 0) {
        setNotice('Não existem turmas disponíveis para apresentar.');
      } else {
        setNotice('Relatório gerado com sucesso.');
      }
    } catch (erro) {
      setRelatorio(null);
      setError(
        erro instanceof Error
          ? erro.message
          : 'Não foi possível gerar o relatório.',
      );
    } finally {
      setLoading(false);
    }
  }

  function limparFiltros() {
    setDataInicio('');
    setDataFim('');
    setRelatorio(null);
    setError('');
    setNotice('');
  }

  return (
    <section aria-labelledby="relatorio-title">
      <div className="card">

        <h1 id="relatorio-title" style={{ margin: '0.6rem 0 0.35rem' }}>
          Relatório de Ocorrências por Turma
        </h1>

        <p className="muted" style={{ marginTop: 0 }}>
          Consulte um resumo das ocorrências registadas nas diferentes turmas
          durante um determinado período.
        </p>
      </div>

      <FormError message={error} />

      {notice && (
        <div className="alert alert-success" role="status">
          {notice}
        </div>
      )}

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>
          <CalendarDays
            size={19}
            aria-hidden="true"
            style={{ verticalAlign: 'middle', marginRight: '0.4rem' }}
          />
          Período do relatório
        </h2>

        <form onSubmit={gerarRelatorio} noValidate>
          <div className="turma-form-grid">
            <div className="form-field">
              <label className="form-label" htmlFor="relatorio-data-inicio">
                Data inicial
              </label>

              <input
                id="relatorio-data-inicio"
                className="form-input"
                type="date"
                value={dataInicio}
                onChange={(event) => setDataInicio(event.target.value)}
                max={dataFim || undefined}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="relatorio-data-fim">
                Data final
              </label>

              <input
                id="relatorio-data-fim"
                className="form-input"
                type="date"
                value={dataFim}
                onChange={(event) => setDataFim(event.target.value)}
                min={dataInicio || undefined}
              />
            </div>
          </div>

          <p className="muted">
            Deixe as datas vazias para consultar todas as ocorrências
            disponíveis.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <Search size={16} aria-hidden="true" />
              {loading ? 'A gerar relatório...' : 'Gerar relatório'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={limparFiltros}
              disabled={loading}
            >
              Limpar filtros
            </button>
          </div>
        </form>
      </div>

      {loading && (
        <div className="card">
          <p className="muted" role="status">
            A consultar os dados e a calcular as ocorrências por turma...
          </p>
        </div>
      )}

      {relatorio && !loading && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>
              <BarChart3
                size={19}
                aria-hidden="true"
                style={{ verticalAlign: 'middle', marginRight: '0.4rem' }}
              />
              Resumo geral
            </h2>

            <div className="turma-form-grid">
              <div className="card" style={{ margin: 0 }}>
                <p className="muted" style={{ marginTop: 0 }}>
                  Total de ocorrências distintas
                </p>
                <h2 style={{ margin: 0, fontSize: '2rem' }}>
                  {relatorio.totalOcorrenciasDistintas}
                </h2>
              </div>

              <div className="card" style={{ margin: 0 }}>
                <p className="muted" style={{ marginTop: 0 }}>
                  Turmas consultadas
                </p>
                <h2 style={{ margin: 0, fontSize: '2rem' }}>
                  {relatorio.totalTurmas}
                </h2>
              </div>
            </div>

            <p className="muted">
              Período: {formatarData(relatorio.periodo.dataInicio)}
              {' — '}
              {formatarData(relatorio.periodo.dataFim)}
            </p>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>
              <FileText
                size={19}
                aria-hidden="true"
                style={{ verticalAlign: 'middle', marginRight: '0.4rem' }}
              />
              Ocorrências por turma
            </h2>

            {relatorio.turmas.length === 0 ? (
              <p className="muted">
                Não existem turmas disponíveis para apresentar.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Turma</th>
                      <th scope="col">Ano / classe</th>
                      <th scope="col">Curso</th>
                      <th scope="col">Total de ocorrências</th>
                    </tr>
                  </thead>

                  <tbody>
                    {relatorio.turmas.map((item) => (
                      <tr key={item.turma.id}>
                        <td>
                          <strong>{item.turma.nome}</strong>
                        </td>
                        <td>{item.turma.ano_classe}</td>
                        <td>{item.turma.curso || '—'}</td>
                        <td>
                          <strong>{item.totalOcorrencias}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

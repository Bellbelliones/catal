import { useEffect, useState } from 'react';
import { listarAlunos, type AlunoRow } from '../services/alunosService';
import { criarOcorrencia } from '../services/ocorrenciasService';

export function OcorrenciasPage() {
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [local, setLocal] = useState('');
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [alunosSelecionados, setAlunosSelecionados] = useState<number[]>([]);

  const [alunos, setAlunos] = useState<AlunoRow[]>([]);
  const [carregandoAlunos, setCarregandoAlunos] = useState(true);
  const [aRegistar, setARegistar] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarAlunos() {
      try {
        setErro('');
        const dados = await listarAlunos();
        setAlunos(dados);
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os alunos.'
        );
      } finally {
        setCarregandoAlunos(false);
      }
    }

    void carregarAlunos();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem('');
    setErro('');

    if (alunosSelecionados.length === 0) {
      setErro('Seleccione pelo menos um aluno.');
      return;
    }

    try {
      setARegistar(true);

      const id = await criarOcorrencia({
        data,
        hora,
        local,
        tipo,
        descricao,
        aluno_ids: alunosSelecionados,
      });

      setMensagem(`Ocorrência registada com sucesso. Número: ${id}`);

      setData('');
      setHora('');
      setLocal('');
      setTipo('');
      setDescricao('');
      setAlunosSelecionados([]);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível registar a ocorrência.'
      );
    } finally {
      setARegistar(false);
    }
  }

  return (
    <section className="card" aria-labelledby="ocorrencias-title">
      <span className="badge">Módulo 3 · Issue #4</span>

      <h1 id="ocorrencias-title">Registo de Ocorrências</h1>

      <p className="muted">
        Registe uma ocorrência escolar e identifique os alunos envolvidos.
      </p>

      <form className="ocorrencias-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="data">Data da ocorrência</label>
          <input
            id="data"
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="hora">Hora da ocorrência</label>
          <input
            id="hora"
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="local">Local da ocorrência</label>
          <input
            id="local"
            type="text"
            value={local}
            onChange={(e) => setLocal(e.target.value)}
            placeholder="Ex.: Sala 12, pátio, laboratório..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">Tipo de ocorrência</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
          >
            <option value="">Seleccione o tipo</option>
            <option value="comportamento">Comportamento inadequado</option>
            <option value="conflito">Conflito entre alunos</option>
            <option value="indisciplina">Indisciplina</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição da ocorrência</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o que aconteceu..."
            rows={4}
            required
          />
        </div>

        <div className="form-group">
          <fieldset>
            <legend>Alunos envolvidos</legend>

            {carregandoAlunos ? (
              <p>Carregando alunos...</p>
            ) : alunos.length === 0 ? (
              <p>Não existem alunos registados.</p>
            ) : (
              alunos.map((aluno) => (
                <label key={aluno.id}>
                  <input
                    type="checkbox"
                    checked={alunosSelecionados.includes(aluno.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setAlunosSelecionados((anteriores) => [
                          ...anteriores,
                          aluno.id,
                        ]);
                      } else {
                        setAlunosSelecionados((anteriores) =>
                          anteriores.filter((id) => id !== aluno.id)
                        );
                      }
                    }}
                  />
                  {aluno.nome}
                </label>
              ))
            )}
          </fieldset>
        </div>

        {mensagem && <p role="status">{mensagem}</p>}
        {erro && <p role="alert">{erro}</p>}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={aRegistar || carregandoAlunos}
        >
          {aRegistar ? 'A registar...' : 'Registar ocorrência'}
        </button>
      </form>
    </section>
  );
}
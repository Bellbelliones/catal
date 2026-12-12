import { useEffect, useState } from 'react';
import { listarAlunos, type AlunoRow } from '../services/alunosService';
import { listarProfessores, type ProfessorRow } from '../services/turmasService';
import {
  criarOcorrencia,
  type PapelParticipante,
  type ParticipanteOcorrenciaInput,
} from '../services/ocorrenciasService';

export function OcorrenciasPage() {
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [local, setLocal] = useState('');
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');

  const [alunos, setAlunos] = useState<AlunoRow[]>([]);
  const [alunosSelecionados, setAlunosSelecionados] = useState<number[]>([]);

  const [professores, setProfessores] = useState<ProfessorRow[]>([]);
  const [professorSelecionado, setProfessorSelecionado] = useState('');
  const [papelSelecionado, setPapelSelecionado] =
    useState<PapelParticipante>('testemunha');

  const [participantesSelecionados, setParticipantesSelecionados] =
    useState<ParticipanteOcorrenciaInput[]>([]);

  const [carregandoDados, setCarregandoDados] = useState(true);
  const [aRegistar, setARegistar] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarDados() {
      try {
        setErro('');

        const [listaAlunos, listaProfessores] = await Promise.all([
          listarAlunos(),
          listarProfessores(),
        ]);

        setAlunos(listaAlunos);
        setProfessores(listaProfessores);
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os dados.'
        );
      } finally {
        setCarregandoDados(false);
      }
    }

    void carregarDados();
  }, []);

  function adicionarParticipante() {
    setErro('');
    setMensagem('');

    if (!professorSelecionado) {
      setErro('Seleccione um professor.');
      return;
    }

    const professor = professores.find(
      (item) => item.id === professorSelecionado
    );

    if (!professor) {
      setErro('O professor seleccionado não foi encontrado.');
      return;
    }

    const jaAdicionado = participantesSelecionados.some(
      (participante) => participante.utilizador_id === professor.id
    );

    if (jaAdicionado) {
      setErro('Este professor já foi adicionado à ocorrência.');
      return;
    }

    const novoParticipante: ParticipanteOcorrenciaInput = {
      utilizador_id: professor.id,
      nome: professor.nome,
      papel: papelSelecionado,
    };

    setParticipantesSelecionados((atuais) => [
      ...atuais,
      novoParticipante,
    ]);

    setProfessorSelecionado('');
  }

  function removerParticipante(utilizadorId: string | null | undefined) {
    setParticipantesSelecionados((atuais) =>
      atuais.filter(
        (participante) => participante.utilizador_id !== utilizadorId
      )
    );
  }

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
        participantes: participantesSelecionados,
      });

      setMensagem(`Ocorrência registada com sucesso. Número: ${id}`);

      setData('');
      setHora('');
      setLocal('');
      setTipo('');
      setDescricao('');
      setAlunosSelecionados([]);
      setParticipantesSelecionados([]);
      setProfessorSelecionado('');
      setPapelSelecionado('testemunha');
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
      <h1 id="ocorrencias-title" style={{ marginTop: 0 }}>
        Registo de Ocorrências
      </h1>

      <p className="muted">
        Registe uma ocorrência escolar e identifique os alunos,
        testemunhas e intervenientes. Os campos assinalados com{' '}
        <span aria-hidden="true">*</span> são obrigatórios.
      </p>

      <form className="ocorrencias-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="data">
            Data <span aria-hidden="true">*</span>
          </label>
          <input
            id="data"
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="hora">Hora (opcional)</label>
          <input
            id="hora"
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="local">
            Local <span aria-hidden="true">*</span>
          </label>
          <input
            id="local"
            type="text"
            value={local}
            onChange={(e) => setLocal(e.target.value)}
            placeholder="Ex.: Sala 2"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">
            Tipo de ocorrência <span aria-hidden="true">*</span>
          </label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
          >
            <option value="">Seleccione o tipo</option>
            <option value="comportamento">Comportamento</option>
            <option value="conflito">Conflito</option>
            <option value="indisciplina">Indisciplina</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descricao">
            Descrição <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={4}
            placeholder="Descreva o que aconteceu..."
            required
          />
        </div>

        <fieldset>
          <legend>
            Alunos envolvidos <span aria-hidden="true">*</span>
          </legend>

          {carregandoDados ? (
            <p>Carregando alunos...</p>
          ) : alunos.length === 0 ? (
            <p>Não existem alunos disponíveis.</p>
          ) : (
            alunos.map((aluno) => (
              <label key={aluno.id}>
                <input
                  type="checkbox"
                  checked={alunosSelecionados.includes(aluno.id)}
                  onChange={(e) => {
                    setAlunosSelecionados((atuais) =>
                      e.target.checked
                        ? [...atuais, aluno.id]
                        : atuais.filter((id) => id !== aluno.id)
                    );
                  }}
                />
                {aluno.nome}
              </label>
            ))
          )}
        </fieldset>

        <fieldset>
          <legend>Testemunhas e intervenientes</legend>

          <p className="muted">
            Esta secção é opcional. Pode adicionar várias pessoas ou
            registar a ocorrência sem testemunhas.
          </p>

          <div className="form-group">
            <label htmlFor="professor">Professor</label>
            <select
              id="professor"
              value={professorSelecionado}
              onChange={(e) => setProfessorSelecionado(e.target.value)}
              disabled={carregandoDados}
            >
              <option value="">Seleccione um professor</option>

              {professores.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="papel">Papel na ocorrência</label>
            <select
              id="papel"
              value={papelSelecionado}
              onChange={(e) =>
                setPapelSelecionado(e.target.value as PapelParticipante)
              }
            >
              <option value="testemunha">Testemunha</option>
              <option value="interveniente">Interveniente</option>
            </select>
          </div>

          <button
            type="button"
            className="btn"
            onClick={adicionarParticipante}
            disabled={carregandoDados || professores.length === 0}
          >
            Adicionar pessoa
          </button>

          {professores.length === 0 && !carregandoDados && (
            <p className="muted">
              Não existem professores disponíveis para seleccionar.
            </p>
          )}

          {participantesSelecionados.length > 0 && (
            <div className="participantes-lista">
              <h3>Pessoas adicionadas</h3>

              {participantesSelecionados.map((participante) => (
                <div
                  className="participante-item"
                  key={participante.utilizador_id}
                >
                  <span>
                    <strong>{participante.nome}</strong>
                    {' — '}
                    {participante.papel === 'testemunha'
                      ? 'Testemunha'
                      : 'Interveniente'}
                  </span>

                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      removerParticipante(participante.utilizador_id)
                    }
                    aria-label={`Remover ${participante.nome}`}
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
          )}
        </fieldset>

        {mensagem && <p role="status">{mensagem}</p>}
        {erro && <p role="alert">{erro}</p>}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={aRegistar || carregandoDados}
        >
          {aRegistar ? 'A registar...' : 'Registar ocorrência'}
        </button>
      </form>
    </section>
  );
}
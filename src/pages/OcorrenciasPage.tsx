
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

import {
  listarAlunos,
  type AlunoRow,
} from '../services/alunosService';

import {
  listarProfessores,
  type ProfessorRow,
} from '../services/turmasService';

import {
  criarOcorrencia,
  type PapelParticipante,
  type ParticipanteOcorrenciaInput,
} from '../services/ocorrenciasService';

type TipoParticipante = 'utilizador' | 'externo';

type PerfilUtilizador =
  | 'coordenador'
  | 'professor'
  | 'administrador';

export function OcorrenciasPage() {
  const { user } = useAuth();

  // Perfil do utilizador autenticado
  const [perfil, setPerfil] = useState<PerfilUtilizador | null>(null);

  const podeGerirParticipantes =
    perfil === 'coordenador' || perfil === 'administrador';

  // Dados principais da ocorrência
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [local, setLocal] = useState('');
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');

  // Alunos
  const [alunos, setAlunos] = useState<AlunoRow[]>([]);
  const [alunosSelecionados, setAlunosSelecionados] = useState<number[]>([]);

  // Participantes com conta
  const [professores, setProfessores] = useState<ProfessorRow[]>([]);
  const [professorSelecionado, setProfessorSelecionado] = useState('');

  // Participantes externos, sem conta
  const [nomeParticipanteExterno, setNomeParticipanteExterno] = useState('');

  // Tipo e papel do participante
  const [tipoParticipante, setTipoParticipante] =
    useState<TipoParticipante>('utilizador');

  const [papelSelecionado, setPapelSelecionado] =
    useState<PapelParticipante>('testemunha');

  // Lista de participantes escolhidos
  const [participantesSelecionados, setParticipantesSelecionados] =
    useState<ParticipanteOcorrenciaInput[]>([]);

  // Estados da página
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [aRegistar, setARegistar] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  // Normaliza nomes para ajudar a detectar participantes repetidos.
  function normalizarNome(nome: string): string {
    return nome
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLocaleLowerCase();
  }

  // Cria uma identificação única para cada participante.
  function obterChaveParticipante(
    participante: ParticipanteOcorrenciaInput,
  ): string {
    if (participante.utilizador_id) {
      return `user:${participante.utilizador_id.toLowerCase()}:${participante.papel}`;
    }

    return `external:${normalizarNome(participante.nome ?? '')}:${participante.papel}`;
  }

  // Carrega os dados necessários e identifica o perfil do utilizador.
  useEffect(() => {
    if (!user) {
      setCarregandoDados(false);
      return;
    }

    let activo = true;

    async function carregarDados() {
      try {
        setErro('');

        // Verificar se o cliente Supabase está configurado.
        const clienteSupabase = supabase;

        if (!clienteSupabase) {
          throw new Error(
            'O Supabase não está configurado. Verifique as variáveis de ambiente.',
          );
        }

        // Consultar o perfil autenticado
        const { data: perfilActual, error: erroPerfil } =
          await clienteSupabase.rpc('perfil_actual');

        if (erroPerfil) {
          throw new Error(
            'Não foi possível identificar o perfil do utilizador.',
          );
        }

        if (
          perfilActual !== 'coordenador' &&
          perfilActual !== 'professor' &&
          perfilActual !== 'administrador'
        ) {
          throw new Error(
            'O teu perfil não tem autorização para registar ocorrências.',
          );
        }

        if (!activo) return;

        setPerfil(perfilActual);

        // Carregar os alunos disponíveis
        const listaAlunos = await listarAlunos();

        if (!activo) return;

        setAlunos(listaAlunos);

        // Apenas Coordenador e Administrador carregam os participantes.
        if (
          perfilActual === 'coordenador' ||
          perfilActual === 'administrador'
        ) {
          const listaProfessores = await listarProfessores();

          if (!activo) return;

          setProfessores(listaProfessores);
        }
      } catch (error) {
        if (!activo) return;

        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os dados.',
        );
      } finally {
        if (activo) {
          setCarregandoDados(false);
        }
      }
    }

    void carregarDados();

    return () => {
      activo = false;
    };
  }, [user]);

  // Adiciona uma testemunha ou interveniente à lista.
  function adicionarParticipante() {
    setErro('');
    setMensagem('');

    // Protecção adicional no frontend.
    if (!podeGerirParticipantes) {
      setErro('Não tens autorização para adicionar participantes.');
      return;
    }

    if (carregandoDados) {
      setErro('Aguarde enquanto os dados são carregados.');
      return;
    }

    let novoParticipante: ParticipanteOcorrenciaInput;

    // PARTICIPANTE COM CONTA NO SISTEMA
    if (tipoParticipante === 'utilizador') {
      if (!professorSelecionado) {
        setErro('Seleccione um professor.');
        return;
      }

      const professor = professores.find(
        (item) => item.id === professorSelecionado,
      );

      if (!professor) {
        setErro('O professor seleccionado não foi encontrado.');
        return;
      }

      novoParticipante = {
        utilizador_id: professor.id,
        nome: professor.nome,
        papel: papelSelecionado,
      };
    } else {
      // PARTICIPANTE EXTERNO, SEM CONTA
      const nome = nomeParticipanteExterno.trim();

      if (!nome) {
        setErro('Introduza o nome da pessoa.');
        return;
      }

      novoParticipante = {
        utilizador_id: null,
        nome,
        papel: papelSelecionado,
      };
    }

    // Impede a repetição da mesma pessoa com o mesmo papel.
    const novaChave = obterChaveParticipante(novoParticipante);

    const jaAdicionado = participantesSelecionados.some(
      (participante) =>
        obterChaveParticipante(participante) === novaChave,
    );

    if (jaAdicionado) {
      setErro(
        'Esta pessoa já foi adicionada à ocorrência com esse papel.',
      );
      return;
    }

    setParticipantesSelecionados((atuais) => [
      ...atuais,
      novoParticipante,
    ]);

    // Limpa os campos depois da adição.
    setProfessorSelecionado('');
    setNomeParticipanteExterno('');
  }

  // Remove um participante da lista.
  function removerParticipante(
    participanteRemover: ParticipanteOcorrenciaInput,
  ) {
    if (!podeGerirParticipantes) return;

    const chaveRemover = obterChaveParticipante(participanteRemover);

    setParticipantesSelecionados((atuais) =>
      atuais.filter(
        (participante) =>
          obterChaveParticipante(participante) !== chaveRemover,
      ),
    );
  }

  // Selecciona ou desmarca um aluno.
  function alternarAluno(alunoId: number, selecionado: boolean) {
    setAlunosSelecionados((atuais) =>
      selecionado
        ? [...atuais, alunoId]
        : atuais.filter((id) => id !== alunoId),
    );
  }

  // Regista a ocorrência.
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

        // Professor não envia participantes.
        participantes: podeGerirParticipantes
          ? participantesSelecionados
          : [],
      });

      setMensagem(
        `Ocorrência registada com sucesso. Número: ${id}`,
      );

      // Limpa o formulário depois do registo bem-sucedido.
      setData('');
      setHora('');
      setLocal('');
      setTipo('');
      setDescricao('');

      setAlunosSelecionados([]);
      setParticipantesSelecionados([]);

      setProfessorSelecionado('');
      setNomeParticipanteExterno('');

      setTipoParticipante('utilizador');
      setPapelSelecionado('testemunha');
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível registar a ocorrência.',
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
        {/* DATA */}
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

        {/* HORA */}
        <div className="form-group">
          <label htmlFor="hora">Hora (opcional)</label>

          <input
            id="hora"
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
          />
        </div>

        {/* LOCAL */}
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

        {/* TIPO */}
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

        {/* DESCRIÇÃO */}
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

        {/* ALUNOS ENVOLVIDOS */}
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
                  onChange={(e) =>
                    alternarAluno(aluno.id, e.target.checked)
                  }
                />

                {aluno.nome}
              </label>
            ))
          )}
        </fieldset>

        {/* TESTEMUNHAS E INTERVENIENTES */}
        {podeGerirParticipantes && (
          <fieldset>
            <legend>Testemunhas e intervenientes</legend>

            <p className="muted">
              Esta secção é opcional. Pode adicionar várias pessoas,
              incluindo pessoas que não possuem conta no sistema.
            </p>

            {/* TIPO DE PARTICIPANTE */}
            <div className="form-group">
              <label htmlFor="tipoParticipante">
                Tipo de pessoa
              </label>

              <select
                id="tipoParticipante"
                value={tipoParticipante}
                onChange={(e) => {
                  setTipoParticipante(
                    e.target.value as TipoParticipante,
                  );

                  setProfessorSelecionado('');
                  setNomeParticipanteExterno('');
                  setErro('');
                }}
                disabled={carregandoDados}
              >
                <option value="utilizador">
                  Professor registado no sistema
                </option>

                <option value="externo">
                  Pessoa sem conta no sistema
                </option>
              </select>
            </div>

            {/* PROFESSOR COM CONTA */}
            {tipoParticipante === 'utilizador' && (
              <div className="form-group">
                <label htmlFor="professor">
                  Professor
                </label>

                <select
                  id="professor"
                  value={professorSelecionado}
                  onChange={(e) =>
                    setProfessorSelecionado(e.target.value)
                  }
                  disabled={carregandoDados}
                >
                  <option value="">
                    Seleccione um professor
                  </option>

                  {professores.map((professor) => (
                    <option
                      key={professor.id}
                      value={professor.id}
                    >
                      {professor.nome}
                    </option>
                  ))}
                </select>

                {professores.length === 0 && !carregandoDados && (
                  <p className="muted">
                    Não existem professores disponíveis para seleccionar.
                  </p>
                )}
              </div>
            )}

            {/* PESSOA EXTERNA */}
            {tipoParticipante === 'externo' && (
              <div className="form-group">
                <label htmlFor="nomeParticipanteExterno">
                  Nome da pessoa
                </label>

                <input
                  id="nomeParticipanteExterno"
                  type="text"
                  value={nomeParticipanteExterno}
                  onChange={(e) =>
                    setNomeParticipanteExterno(e.target.value)
                  }
                  placeholder="Introduza o nome completo"
                  maxLength={150}
                  disabled={carregandoDados}
                />

                <p className="muted">
                  Utilize esta opção para registar uma pessoa que não
                  possui conta na plataforma.
                </p>
              </div>
            )}

            {/* PAPEL */}
            <div className="form-group">
              <label htmlFor="papel">
                Papel na ocorrência
              </label>

              <select
                id="papel"
                value={papelSelecionado}
                onChange={(e) =>
                  setPapelSelecionado(
                    e.target.value as PapelParticipante,
                  )
                }
                disabled={carregandoDados}
              >
                <option value="testemunha">Testemunha</option>
                <option value="interveniente">Interveniente</option>
              </select>
            </div>

            {/* ADICIONAR PARTICIPANTE */}
            <button
              type="button"
              className="btn"
              onClick={adicionarParticipante}
              disabled={carregandoDados}
            >
              Adicionar pessoa
            </button>

            {/* LISTA DE PARTICIPANTES */}
            {participantesSelecionados.length > 0 && (
              <div className="participantes-lista">
                <h3>Pessoas adicionadas</h3>

                {participantesSelecionados.map((participante) => (
                  <div
                    className="participante-item"
                    key={obterChaveParticipante(participante)}
                  >
                    <span>
                      <strong>{participante.nome}</strong>
                      {' — '}
                      {participante.papel === 'testemunha'
                        ? 'Testemunha'
                        : 'Interveniente'}
                      {!participante.utilizador_id && (
                        <span className="muted">
                          {' '}(Sem conta)
                        </span>
                      )}
                    </span>

                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        removerParticipante(participante)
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
        )}

        {/* MENSAGENS */}
        {mensagem && <p role="status">{mensagem}</p>}

        {erro && <p role="alert">{erro}</p>}

        {/* SUBMISSÃO */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={aRegistar || carregandoDados || !perfil}
        >
          {aRegistar ? 'A registar...' : 'Registar ocorrência'}
        </button>
      </form>
    </section>
  );
}

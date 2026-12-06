import { supabase } from '../lib/supabase';

/**
 * Representa uma turma conforme a tabela public.turma.
 */
export interface TurmaRow {
  id: number;
  nome: string;
  ano_classe: string;
  curso: string | null;
  arquivada: boolean;
  professor_id: string | null;
}

/**
 * Representa um professor apresentado na lista de responsáveis.
 */
export interface ProfessorRow {
  id: string;
  nome: string;
}

/**
 * Representa a ligação de um aluno a uma turma.
 * O turma_id pode ser null se o aluno ainda não estiver
 * associado a uma turma.
 */
export interface AlunoTurmaRow {
  turma_id: number | null;
}

/**
 * Dados necessários para criar uma turma.
 */
export interface NovaTurma {
  nome: string;
  ano_classe: string;
  curso: string | null;
  professor_id: string | null;
}

/**
 * Dados que podem ser alterados numa turma.
 */
export type AtualizacaoTurma = Partial<NovaTurma> & {
  arquivada?: boolean;
};

/**
 * Obtém o cliente Supabase.
 * Interrompe a operação se o Supabase não estiver configurado.
 */
function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifica o ficheiro .env.',
    );
  }

  return supabase;
}

/**
 * Lança um erro com o código e a mensagem recebidos do Supabase.
 * Manter o código permite à página identificar erros específicos,
 * como a restrição de chave estrangeira 23503.
 */
function lancarErro(
  acao: string,
  erro: { code?: string | null; message: string },
): never {
  const codigo = erro.code ? `${erro.code}: ` : '';

  throw new Error(`${acao}. ${codigo}${erro.message}`);
}

/**
 * Trata erros específicos ao criar ou atualizar uma turma.
 * O código 23505 indica uma violação de unicidade.
 */
function lancarErroTurma(
  acao: string,
  erro: { code?: string | null; message: string },
): never {
  if (erro.code === '23505') {
    throw new Error('Já existe uma turma com esse código.');
  }

  lancarErro(acao, erro);
}

/**
 * Lista as turmas, ordenadas por ano/classe e nome.
 */
export async function listarTurmas(): Promise<TurmaRow[]> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('turma')
    .select('id, nome, ano_classe, curso, arquivada, professor_id')
    .order('ano_classe')
    .order('nome');

  if (error) {
    lancarErro('Não foi possível carregar as turmas', error);
  }

  return (data ?? []) as TurmaRow[];
}

/**
 * Lista os utilizadores cujo perfil é professor,
 * ordenados pelo nome.
 */
export async function listarProfessores(): Promise<ProfessorRow[]> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('utilizador')
    .select('id, nome')
    .eq('perfil', 'professor')
    .order('nome');

  if (error) {
    lancarErro('Não foi possível carregar os professores', error);
  }

  return (data ?? []) as ProfessorRow[];
}

/**
 * Lista a turma associada a cada aluno.
 * A página usa estes dados para calcular quantos alunos
 * existem em cada turma.
 */
export async function listarTurmasDosAlunos(): Promise<AlunoTurmaRow[]> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('aluno')
    .select('turma_id');

  if (error) {
    lancarErro('Não foi possível carregar os alunos das turmas', error);
  }

  return (data ?? []) as AlunoTurmaRow[];
}

/**
 * Cria uma turma.
 */
export async function criarTurma(dados: NovaTurma): Promise<void> {
  const client = obterSupabase();

  const { error } = await client
    .from('turma')
    .insert(dados);

  if (error) {
    lancarErroTurma('Não foi possível criar a turma', error);
  }
}

/**
 * Atualiza os dados de uma turma existente.
 */
export async function atualizarTurma(
  id: number,
  dados: AtualizacaoTurma,
): Promise<void> {
  const client = obterSupabase();

  const { error } = await client
    .from('turma')
    .update(dados)
    .eq('id', id);

  if (error) {
    lancarErroTurma('Não foi possível atualizar a turma', error);
  }
}

/**
 * Altera o estado de arquivo de uma turma.
 * arquivada = true  -> arquivar
 * arquivada = false -> reactivar
 */
export async function definirEstadoArquivoTurma(
  id: number,
  arquivada: boolean,
): Promise<void> {
  const client = obterSupabase();

  const { error } = await client
    .from('turma')
    .update({ arquivada })
    .eq('id', id);

  if (error) {
    lancarErro(
      arquivada
        ? 'Não foi possível arquivar a turma'
        : 'Não foi possível reactivar a turma',
      error,
    );
  }
}

/**
 * Elimina uma turma.
 * A página deve confirmar antes de chamar esta função
 * e impedir a eliminação quando ainda existirem alunos associados.
 */
export async function eliminarTurma(id: number): Promise<void> {
  const client = obterSupabase();

  const { error } = await client
    .from('turma')
    .delete()
    .eq('id', id);

  if (error) {
    lancarErro('Não foi possível eliminar a turma', error);
  }
}
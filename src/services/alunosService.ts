import { supabase } from '../lib/supabase';

/**
 * Representa um aluno conforme a tabela public.aluno.
 */
export interface AlunoRow {
  id: number;
  nome: string;
  data_nascimento: string | null;
  numero_processo: string;
  turma_id: number;
}

/**
 * Dados necessários para registar um aluno.
 */
export interface NovoAluno {
  nome: string;
  numero_processo: string;
  turma_id: number;
  data_nascimento?: string | null;
}

/**
 * Dados que podem ser alterados num aluno.
 */
export type AtualizacaoAluno = Partial<NovoAluno>;

/**
 * Obtém o cliente Supabase.
 */
function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifica o ficheiro .env.'
    );
  }

  return supabase;
}

/**
 * Lista os alunos.
 *
 * Se receber um turmaId, apresenta apenas
 * os alunos associados a essa turma.
 */
export async function listarAlunos(
  turmaId?: number
): Promise<AlunoRow[]> {
  const client = obterSupabase();

  let query = client
    .from('aluno')
    .select('*')
    .order('nome', { ascending: true });

  if (turmaId !== undefined) {
    query = query.eq('turma_id', turmaId);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(
      `Erro ao listar alunos: ${error.message}`
    );
  }

  return (data ?? []) as AlunoRow[];
}

/**
 * Regista um novo aluno.
 */
export async function criarAluno(
  dados: NovoAluno
): Promise<AlunoRow> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('aluno')
    .insert(dados)
    .select()
    .single();

  if (error) {
    throw new Error(
      `Erro ao registar aluno: ${error.message}`
    );
  }

  return data as AlunoRow;
}

/**
 * Atualiza os dados de um aluno existente.
 */
export async function atualizarAluno(
  id: number,
  dados: AtualizacaoAluno
): Promise<AlunoRow> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('aluno')
    .update(dados)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(
      `Erro ao atualizar aluno: ${error.message}`
    );
  }

  return data as AlunoRow;
}
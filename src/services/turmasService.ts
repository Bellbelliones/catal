import { supabase } from '../lib/supabase';

/**
 * Representa uma turma conforme a tabela public.turma
 * definida no schema.sql.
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
 * Dados necessários para criar uma turma.
 *
 * O id é gerado automaticamente pela base de dados.
 */
export interface NovaTurma {
  nome: string;
  ano_classe: string;
  curso?: string | null;
  professor_id?: string | null;
}

/**
 * Dados que podem ser alterados numa turma existente.
 */
export type AtualizacaoTurma = Partial<NovaTurma> & {
  arquivada?: boolean;
};

/**
 * Obtém o cliente Supabase.
 *
 * Se o Supabase não estiver configurado,
 * interrompe a operação com uma mensagem clara.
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
 * Lista as turmas.
 *
 * Por padrão, devolve apenas as turmas não arquivadas.
 * Se incluirArquivadas for true, devolve todas.
 */
export async function listarTurmas(
  incluirArquivadas = false
): Promise<TurmaRow[]> {
  const client = obterSupabase();

  let query = client
    .from('turma')
    .select('*')
    .order('nome', { ascending: true });

  if (!incluirArquivadas) {
    query = query.eq('arquivada', false);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(
      `Erro ao listar turmas: ${error.message}`
    );
  }

  return (data ?? []) as TurmaRow[];
}

/**
 * Cria uma turma.
 */
export async function criarTurma(
  dados: NovaTurma
): Promise<TurmaRow> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('turma')
    .insert(dados)
    .select()
    .single();

  if (error) {
    throw new Error(
      `Erro ao criar turma: ${error.message}`
    );
  }

  return data as TurmaRow;
}

/**
 * Atualiza os dados de uma turma existente.
 */
export async function atualizarTurma(
  id: number,
  dados: AtualizacaoTurma
): Promise<TurmaRow> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('turma')
    .update(dados)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(
      `Erro ao atualizar turma: ${error.message}`
    );
  }

  return data as TurmaRow;
}

/**
 * Arquiva uma turma sem a eliminar da base de dados.
 */
export async function arquivarTurma(
  id: number
): Promise<TurmaRow> {
  return atualizarTurma(id, {
    arquivada: true,
  });
}
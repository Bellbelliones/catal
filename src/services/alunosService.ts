import { supabase } from '../lib/supabase';

/**
 * Representa um aluno conforme a tabela public.aluno.
 * Os nomes das propriedades correspondem às colunas da base de dados.
 */
export interface AlunoRow {
  id: number;
  nome: string;
  data_nascimento: string | null;
  numero_processo: string;
  turma_id: number;
}

/** Dados obrigatórios para registar um aluno. */
export interface NovoAluno {
  nome: string;
  data_nascimento: string;
  numero_processo: string;
  turma_id: number;
}

/** Campos que podem ser alterados num aluno. */
export type AtualizacaoAluno = Partial<NovoAluno>;

/**
 * Obtém o cliente Supabase e informa claramente quando falta configuração.
 */
function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifica as credenciais no ficheiro .env.',
    );
  }

  return supabase;
}

/** Limpa espaços no início/fim e rejeita texto vazio. */
function textoObrigatorio(valor: string, campo: string): string {
  const limpo = valor.trim();

  if (!limpo) {
    throw new Error(`O campo "${campo}" é obrigatório.`);
  }

  return limpo;
}

/** Valida e normaliza os dados recebidos para criar ou editar um aluno. */
function validarDadosAluno(
  dados: NovoAluno | AtualizacaoAluno,
): AtualizacaoAluno {
  const resultado: AtualizacaoAluno = {};

  if ('nome' in dados) {
    resultado.nome = textoObrigatorio(dados.nome ?? '', 'Nome');
  }

  if ('numero_processo' in dados) {
    resultado.numero_processo = textoObrigatorio(
      dados.numero_processo ?? '',
      'Número de processo',
    );
  }

  if ('data_nascimento' in dados) {
    const data = dados.data_nascimento?.trim();

    if (!data) {
      throw new Error('A data de nascimento é obrigatória.');
    }

    // O formato esperado pelo input date e pelo PostgreSQL é YYYY-MM-DD.
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      throw new Error(
        'A data de nascimento deve estar no formato AAAA-MM-DD.',
      );
    }

    const dataValidada = new Date(`${data}T00:00:00Z`);

    if (
      Number.isNaN(dataValidada.getTime()) ||
      dataValidada.toISOString().slice(0, 10) !== data
    ) {
      throw new Error('A data de nascimento indicada não é válida.');
    }

    if (data > new Date().toISOString().slice(0, 10)) {
      throw new Error('A data de nascimento não pode ser uma data futura.');
    }

    resultado.data_nascimento = data;
  }

  if ('turma_id' in dados) {
    const turmaId = dados.turma_id;

    // Correcção: confirma primeiro que turmaId é um número.
    if (
      typeof turmaId !== 'number' ||
      !Number.isInteger(turmaId) ||
      turmaId <= 0
    ) {
      throw new Error('Selecciona uma turma válida.');
    }

    resultado.turma_id = turmaId;
  }

  return resultado;
}

/**
 * Confirma que a turma existe e não está arquivada.
 * A coluna "arquivada" é a usada no serviço de gestão de turmas.
 */
async function validarTurmaActiva(turmaId: number): Promise<void> {
  const client = obterSupabase();

  const { data, error } = await client
    .from('turma')
    .select('id')
    .eq('id', turmaId)
    .eq('arquivada', false)
    .maybeSingle();

  if (error) {
    throw new Error(
      `Não foi possível validar a turma seleccionada: ${error.message}`,
    );
  }

  if (!data) {
    throw new Error(
      'A turma seleccionada não existe ou está arquivada. Escolhe uma turma activa.',
    );
  }
}

/**
 * Verifica se o número de processo já pertence a outro aluno.
 * O idActual é usado durante a edição para permitir manter o próprio número.
 */
async function validarNumeroProcessoUnico(
  numeroProcesso: string,
  idActual?: number,
): Promise<void> {
  const client = obterSupabase();

  let query = client
    .from('aluno')
    .select('id')
    .eq('numero_processo', numeroProcesso);

  if (idActual !== undefined) {
    query = query.neq('id', idActual);
  }

  const { data, error } = await query.limit(1);

  if (error) {
    throw new Error(
      `Não foi possível verificar o número de processo: ${error.message}`,
    );
  }

  if (data && data.length > 0) {
    throw new Error(
      `O número de processo "${numeroProcesso}" já está registado noutro aluno.`,
    );
  }
}

/**
 * Converte erros comuns do PostgreSQL/Supabase em mensagens mais claras.
 */
function mensagemErro(
  acao: string,
  erro: { code?: string; message: string },
): never {
  if (erro.code === '23505') {
    throw new Error(
      'Não foi possível guardar o aluno: o número de processo já está registado.',
    );
  }

  if (erro.code === '23503') {
    throw new Error(
      'Não foi possível guardar o aluno: a turma seleccionada já não existe.',
    );
  }

  if (erro.code === '23502') {
    throw new Error(
      'Não foi possível guardar o aluno: preenche todos os campos obrigatórios.',
    );
  }

  throw new Error(`${acao}: ${erro.message}`);
}

/**
 * Lista os alunos por ordem alfabética.
 * Pode receber um turmaId para listar apenas os alunos dessa turma.
 */
export async function listarAlunos(
  turmaId?: number,
): Promise<AlunoRow[]> {
  const client = obterSupabase();

  if (
    turmaId !== undefined &&
    (!Number.isInteger(turmaId) || turmaId <= 0)
  ) {
    throw new Error('O identificador da turma é inválido.');
  }

  let query = client
    .from('aluno')
    .select('id, nome, data_nascimento, numero_processo, turma_id')
    .order('nome', { ascending: true });

  if (turmaId !== undefined) {
    query = query.eq('turma_id', turmaId);
  }

  const { data, error } = await query;

  if (error) {
    mensagemErro('Não foi possível carregar os alunos', error);
  }

  return (data ?? []) as AlunoRow[];
}

/** Consulta os dados de um aluno pelo seu identificador. */
export async function consultarAluno(id: number): Promise<AlunoRow> {
  const client = obterSupabase();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('O identificador do aluno é inválido.');
  }

  const { data, error } = await client
    .from('aluno')
    .select('id, nome, data_nascimento, numero_processo, turma_id')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    mensagemErro('Não foi possível consultar o aluno', error);
  }

  if (!data) {
    throw new Error(
      'Não foi encontrado nenhum aluno com esse identificador.',
    );
  }

  return data as AlunoRow;
}

/**
 * Pesquisa por nome ou número de processo.
 * Uma pesquisa vazia devolve a lista completa.
 */
export async function pesquisarAlunos(
  termo: string,
): Promise<AlunoRow[]> {
  const pesquisa = termo.trim();

  if (!pesquisa) {
    return listarAlunos();
  }

  const client = obterSupabase();
  const padrao = `%${pesquisa.replace(/[\\%_]/g, '\\$&')}%`;

  const [porNome, porProcesso] = await Promise.all([
    client
      .from('aluno')
      .select('id, nome, data_nascimento, numero_processo, turma_id')
      .ilike('nome', padrao),

    client
      .from('aluno')
      .select('id, nome, data_nascimento, numero_processo, turma_id')
      .ilike('numero_processo', padrao),
  ]);

  if (porNome.error) {
    mensagemErro(
      'Não foi possível pesquisar alunos por nome',
      porNome.error,
    );
  }

  if (porProcesso.error) {
    mensagemErro(
      'Não foi possível pesquisar alunos por número de processo',
      porProcesso.error,
    );
  }

  const resultados = new Map<number, AlunoRow>();

  for (const aluno of [
    ...(porNome.data ?? []),
    ...(porProcesso.data ?? []),
  ]) {
    resultados.set(aluno.id, aluno as AlunoRow);
  }

  return [...resultados.values()].sort((a, b) =>
    a.nome.localeCompare(b.nome),
  );
}

/** Regista um aluno após validar os dados, a turma e o número de processo. */
export async function criarAluno(
  dados: NovoAluno,
): Promise<AlunoRow> {
  const client = obterSupabase();
  const validos = validarDadosAluno(dados) as NovoAluno;

  await validarTurmaActiva(validos.turma_id);
  await validarNumeroProcessoUnico(validos.numero_processo);

  const { data, error } = await client
    .from('aluno')
    .insert(validos)
    .select('id, nome, data_nascimento, numero_processo, turma_id')
    .single();

  if (error) {
    mensagemErro('Não foi possível registar o aluno', error);
  }

  return data as AlunoRow;
}

/** Actualiza os campos enviados de um aluno existente. */
export async function atualizarAluno(
  id: number,
  dados: AtualizacaoAluno,
): Promise<AlunoRow> {
  const client = obterSupabase();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('O identificador do aluno é inválido.');
  }

  if (Object.keys(dados).length === 0) {
    throw new Error('Indica pelo menos um campo para actualizar.');
  }

  // Confirma que o aluno existe antes de tentar alterá-lo.
  await consultarAluno(id);

  const validos = validarDadosAluno(dados);

  if (validos.turma_id !== undefined) {
    await validarTurmaActiva(validos.turma_id);
  }

  if (validos.numero_processo !== undefined) {
    await validarNumeroProcessoUnico(validos.numero_processo, id);
  }

  const { data, error } = await client
    .from('aluno')
    .update(validos)
    .eq('id', id)
    .select('id, nome, data_nascimento, numero_processo, turma_id')
    .single();

  if (error) {
    mensagemErro('Não foi possível actualizar o aluno', error);
  }

  return data as AlunoRow;
}
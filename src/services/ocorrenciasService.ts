
import { supabase } from '../lib/supabase';

/** Perfis existentes no sistema. As permissões efectivas são sempre aplicadas pelo RLS. */
export type PerfilUtilizador = 'coordenador' | 'professor' | 'administrador';
export type PapelParticipante = 'testemunha' | 'interveniente';

/** Dados de uma testemunha/interveniente, com ou sem conta no sistema. */
export interface ParticipanteOcorrenciaInput {
  papel: PapelParticipante;
  utilizador_id?: string | null;
  nome?: string;
}

export interface ParticipanteOcorrencia extends ParticipanteOcorrenciaInput {
  id: number;
  ocorrencia_id: number;
  utilizador_id: string | null;
  nome: string;
}

export interface NovaOcorrencia {
  data: string;
  hora?: string | null;
  local: string;
  tipo: string;
  descricao: string;
  aluno_ids: number[];
  participantes?: ParticipanteOcorrenciaInput[];
}

export type AtualizacaoOcorrencia = Partial<
  Pick<NovaOcorrencia, 'data' | 'hora' | 'local' | 'tipo' | 'descricao'>
>;

export interface OcorrenciaRow {
  id: number;
  data: string;
  hora: string | null;
  local: string;
  tipo: string;
  descricao: string;
  registada_por: string;
  criada_em: string;
}

export interface AlunoOcorrencia {
  id: number;
  aluno_id: number;
  ocorrencia_id: number;
}

export interface AlunoAssociadoOcorrencia {
  id: number;
  nome: string;
  numero_processo: string;
  turma_id: number;
}

export interface OcorrenciaCompleta extends OcorrenciaRow {
  alunos: AlunoAssociadoOcorrencia[];
  participantes: ParticipanteOcorrencia[];
}

export interface FiltrosOcorrencias {
  dataInicio?: string;
  dataFim?: string;
  tipo?: string;
  alunoId?: number;
  turmaId?: number;
  termo?: string;
  limite?: number;
}

function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifica as credenciais no ficheiro .env.',
    );
  }

  return supabase;
}

function validarId(id: number, entidade: string): number {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`O identificador de ${entidade} é inválido.`);
  }

  return id;
}

function textoObrigatorio(valor: unknown, campo: string): string {
  if (typeof valor !== 'string' || !valor.trim()) {
    throw new Error(`O campo "${campo}" é obrigatório.`);
  }

  return valor.trim();
}

function validarData(data: string): string {
  const valor = textoObrigatorio(data, 'Data');

  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error('A data deve estar no formato AAAA-MM-DD.');
  }

  const parsed = new Date(`${valor}T00:00:00Z`);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== valor
  ) {
    throw new Error('A data indicada não é válida.');
  }

  return valor;
}

function validarHora(hora?: string | null): string | null {
  if (hora == null || hora.trim() === '') return null;

  const valor = hora.trim();

  if (!/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(valor)) {
    throw new Error('A hora deve estar no formato HH:MM ou HH:MM:SS.');
  }

  return valor.length === 5 ? `${valor}:00` : valor;
}

function validarListaAlunos(ids: number[]): number[] {
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new Error('Selecciona pelo menos um aluno para a ocorrência.');
  }

  if (!ids.every((id) => Number.isSafeInteger(id) && id > 0)) {
    throw new Error('A lista contém um identificador de aluno inválido.');
  }

  if (new Set(ids).size !== ids.length) {
    throw new Error(
      'Não podes associar o mesmo aluno mais de uma vez à ocorrência.',
    );
  }

  return [...ids];
}

/**
 * Valida participantes com conta e participantes externos.
 *
 * Com conta: envia utilizador_id e papel.
 * Sem conta: envia nome, utilizador_id null e papel.
 */
function validarParticipantes(
  participantes: ParticipanteOcorrenciaInput[] = [],
): ParticipanteOcorrenciaInput[] {
  if (!Array.isArray(participantes)) {
    throw new Error('A lista de testemunhas/intervenientes é inválida.');
  }

  const vistos = new Set<string>();

  return participantes.map((p, indice) => {
    if (!p || typeof p !== 'object' || Array.isArray(p)) {
      throw new Error(`O participante ${indice + 1} é inválido.`);
    }

    if (
      p.papel !== 'testemunha' &&
      p.papel !== 'interveniente'
    ) {
      throw new Error(
        `O participante ${indice + 1} deve ser testemunha ou interveniente.`,
      );
    }

    if (
      p.utilizador_id !== undefined &&
      p.utilizador_id !== null &&
      typeof p.utilizador_id !== 'string'
    ) {
      throw new Error(
        `O identificador do participante ${indice + 1} é inválido.`,
      );
    }

    const utilizadorId = p.utilizador_id?.trim() || null;

    // PARTICIPANTE COM CONTA
    if (utilizadorId) {
      const uuidValido =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

      if (!uuidValido.test(utilizadorId)) {
        throw new Error(
          `O ID do utilizador no participante ${indice + 1} não é um UUID válido.`,
        );
      }

      const key = `user:${utilizadorId.toLowerCase()}:${p.papel}`;

      if (vistos.has(key)) {
        throw new Error(
          'O mesmo utilizador foi indicado mais de uma vez com o mesmo papel.',
        );
      }

      vistos.add(key);

      return {
        utilizador_id: utilizadorId,
        papel: p.papel,
      };
    }

    // PARTICIPANTE EXTERNO, SEM CONTA
    const nome = textoObrigatorio(
      p.nome,
      `Nome do participante ${indice + 1}`,
    );

    const nomeNormalizado = nome
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLocaleLowerCase();

    const key = `external:${nomeNormalizado}:${p.papel}`;

    if (vistos.has(key)) {
      throw new Error(
        'A mesma pessoa foi indicada mais de uma vez com o mesmo papel.',
      );
    }

    vistos.add(key);

    return {
      nome,
      papel: p.papel,
      utilizador_id: null,
    };
  });
}

function validarNovaOcorrencia(dados: NovaOcorrencia): NovaOcorrencia {
  if (!dados || typeof dados !== 'object') {
    throw new Error('Os dados da ocorrência são inválidos.');
  }

  return {
    data: validarData(dados.data),
    hora: validarHora(dados.hora),
    local: textoObrigatorio(dados.local, 'Local'),
    tipo: textoObrigatorio(dados.tipo, 'Tipo'),
    descricao: textoObrigatorio(dados.descricao, 'Descrição'),
    aluno_ids: validarListaAlunos(dados.aluno_ids),
    participantes: validarParticipantes(dados.participantes),
  };
}

function converterErro(
  acao: string,
  erro: { code?: string; message: string },
): never {
  switch (erro.code) {
    case '42501':
      throw new Error('Não tens permissões para realizar esta operação.');

    case '23503':
      throw new Error(
        'Um dos registos relacionados já não existe. Actualiza a página e tenta novamente.',
      );

    case '23505':
      throw new Error(
        'Este registo já existe. Verifica se não foi repetido.',
      );

    case '23502':
      throw new Error('Preenche todos os campos obrigatórios.');

    case '23514':
      throw new Error(
        'Um dos dados enviados não respeita as regras de validação da base de dados.',
      );

    case '22023':
      throw new Error(erro.message);

    case '22P02':
      throw new Error(
        'Um dos identificadores enviados possui um formato inválido.',
      );

    case 'PGRST202':
      throw new Error(
        'A função SQL registar_ocorrencia_completa não foi encontrada. Verifica se foi criada no Supabase e se o esquema foi actualizado.',
      );

    case 'PGRST203':
      throw new Error(
        'Existe um problema na identificação da função SQL. Verifica se há funções com assinaturas incompatíveis no Supabase.',
      );

    default:
      throw new Error(`${acao}: ${erro.message}`);
  }
}

function validarFiltros(filtros: FiltrosOcorrencias): void {
  if (filtros.dataInicio) validarData(filtros.dataInicio);
  if (filtros.dataFim) validarData(filtros.dataFim);

  if (
    filtros.dataInicio &&
    filtros.dataFim &&
    filtros.dataInicio > filtros.dataFim
  ) {
    throw new Error(
      'A data inicial não pode ser posterior à data final.',
    );
  }

  if (filtros.alunoId !== undefined) {
    validarId(filtros.alunoId, 'aluno');
  }

  if (filtros.turmaId !== undefined) {
    validarId(filtros.turmaId, 'turma');
  }

  if (
    filtros.limite !== undefined &&
    (!Number.isInteger(filtros.limite) ||
      filtros.limite < 1 ||
      filtros.limite > 500)
  ) {
    throw new Error('O limite deve ser um número entre 1 e 500.');
  }
}

/** CREATE: regista ocorrência, alunos e participantes numa transacção SQL. */
export async function criarOcorrencia(
  dados: NovaOcorrencia,
): Promise<number> {
  const client = obterSupabase();
  const v = validarNovaOcorrencia(dados);

  const { data, error } = await client.rpc(
    'registar_ocorrencia_completa',
    {
      p_data: v.data,
      p_hora: v.hora,
      p_local: v.local,
      p_tipo: v.tipo,
      p_descricao: v.descricao,
      p_aluno_ids: v.aluno_ids,
      p_participantes: v.participantes ?? [],
    },
  );

  if (error) {
    converterErro('Não foi possível registar a ocorrência', error);
  }

  if (
    typeof data !== 'number' ||
    !Number.isSafeInteger(data) ||
    data <= 0
  ) {
    throw new Error(
      'A operação terminou, mas não foi possível obter o ID da ocorrência.',
    );
  }

  return data;
}

/** READ: lista ocorrências visíveis ao utilizador autenticado, conforme RLS. */
export async function listarOcorrencias(
  filtros: FiltrosOcorrencias = {},
): Promise<OcorrenciaRow[]> {
  const client = obterSupabase();
  validarFiltros(filtros);

  let query = client
    .from('ocorrencia')
    .select('id, data, hora, local, tipo, descricao, registada_por, criada_em')
    .order('data', { ascending: false })
    .order('hora', { ascending: false });

  if (filtros.dataInicio) {
    query = query.gte('data', filtros.dataInicio);
  }

  if (filtros.dataFim) {
    query = query.lte('data', filtros.dataFim);
  }

  if (filtros.tipo?.trim()) {
    query = query.ilike('tipo', `%${filtros.tipo.trim()}%`);
  }

  if (filtros.termo?.trim()) {
    const termo = filtros.termo.trim().replace(/[,%()]/g, ' ');

    query = query.or(
      `local.ilike.%${termo}%,tipo.ilike.%${termo}%,descricao.ilike.%${termo}%`,
    );
  }

  const { data, error } = await query;

  if (error) {
    converterErro('Não foi possível listar as ocorrências', error);
  }

  let ocorrencias = (data ?? []) as OcorrenciaRow[];

  // Os filtros relacionais são aplicados através das tabelas de associação.
  if (
    filtros.alunoId !== undefined ||
    filtros.turmaId !== undefined
  ) {
    let ligacoesQuery = client
      .from('aluno_ocorrencia')
      .select('ocorrencia_id, aluno_id');

    if (filtros.alunoId !== undefined) {
      ligacoesQuery = ligacoesQuery.eq('aluno_id', filtros.alunoId);
    }

    const { data: ligacoes, error: ligacoesError } =
      await ligacoesQuery;

    if (ligacoesError) {
      converterErro(
        'Não foi possível filtrar as ocorrências pelos alunos',
        ligacoesError,
      );
    }

    let ids = [
      ...new Set(
        (ligacoes ?? []).map((l) => l.ocorrencia_id as number),
      ),
    ];

    if (filtros.turmaId !== undefined) {
      const { data: alunos, error: alunosError } = await client
        .from('aluno')
        .select('id')
        .eq('turma_id', filtros.turmaId);

      if (alunosError) {
        converterErro(
          'Não foi possível filtrar os alunos pela turma',
          alunosError,
        );
      }

      const idsTurma = new Set(
        (alunos ?? []).map((a) => a.id as number),
      );

      const { data: ligacoesTurma, error: ltError } = await client
        .from('aluno_ocorrencia')
        .select('ocorrencia_id, aluno_id');

      if (ltError) {
        converterErro(
          'Não foi possível consultar as associações da turma',
          ltError,
        );
      }

      const idsDaTurma = new Set(
        (ligacoesTurma ?? [])
          .filter((l) => idsTurma.has(l.aluno_id as number))
          .map((l) => l.ocorrencia_id as number),
      );

      ids =
        filtros.alunoId !== undefined
          ? ids.filter((id) => idsDaTurma.has(id))
          : [...idsDaTurma];
    }

    ocorrencias = ocorrencias.filter((o) => ids.includes(o.id));
  }

  return filtros.limite
    ? ocorrencias.slice(0, filtros.limite)
    : ocorrencias;
}

/** READ: consulta uma ocorrência com os alunos e participantes associados. */
export async function consultarOcorrencia(
  id: number,
): Promise<OcorrenciaCompleta> {
  validarId(id, 'ocorrência');

  const client = obterSupabase();

  const { data: ocorrencia, error } = await client
    .from('ocorrencia')
    .select('id, data, hora, local, tipo, descricao, registada_por, criada_em')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    converterErro('Não foi possível consultar a ocorrência', error);
  }

  if (!ocorrencia) {
    throw new Error(
      'Não foi encontrada uma ocorrência com esse identificador.',
    );
  }

  const [ligacoesResult, participantesResult] = await Promise.all([
    client
      .from('aluno_ocorrencia')
      .select('aluno_id')
      .eq('ocorrencia_id', id),

    client
      .from('participante')
      .select('id, ocorrencia_id, utilizador_id, nome, papel')
      .eq('ocorrencia_id', id),
  ]);

  if (ligacoesResult.error) {
    converterErro(
      'Não foi possível consultar os alunos da ocorrência',
      ligacoesResult.error,
    );
  }

  if (participantesResult.error) {
    converterErro(
      'Não foi possível consultar os participantes',
      participantesResult.error,
    );
  }

  const alunoIds = [
    ...new Set(
      (ligacoesResult.data ?? []).map((l) => l.aluno_id as number),
    ),
  ];

  let alunos: AlunoAssociadoOcorrencia[] = [];

  if (alunoIds.length) {
    const { data, error: alunosError } = await client
      .from('aluno')
      .select('id, nome, numero_processo, turma_id')
      .in('id', alunoIds)
      .order('nome');

    if (alunosError) {
      converterErro(
        'Não foi possível carregar os alunos associados',
        alunosError,
      );
    }

    alunos = (data ?? []) as AlunoAssociadoOcorrencia[];
  }

  return {
    ...(ocorrencia as OcorrenciaRow),
    alunos,
    participantes: (participantesResult.data ??
      []) as ParticipanteOcorrencia[],
  };
}

/** READ: pesquisa por texto nos campos textuais da ocorrência. */
export async function pesquisarOcorrencias(
  termo: string,
  limite = 100,
): Promise<OcorrenciaRow[]> {
  const pesquisa = textoObrigatorio(termo, 'Termo de pesquisa');

  return listarOcorrencias({
    termo: pesquisa,
    limite,
  });
}

/** UPDATE: actualiza os campos principais. RLS limita a operação aos perfis autorizados. */
export async function atualizarOcorrencia(
  id: number,
  dados: AtualizacaoOcorrencia,
): Promise<OcorrenciaRow> {
  validarId(id, 'ocorrência');

  if (!dados || Object.keys(dados).length === 0) {
    throw new Error('Indica pelo menos um campo para actualizar.');
  }

  const payload: Record<string, string | null> = {};

  if ('data' in dados) {
    payload.data = validarData(dados.data ?? '');
  }

  if ('hora' in dados) {
    payload.hora = validarHora(dados.hora);
  }

  if ('local' in dados) {
    payload.local = textoObrigatorio(dados.local, 'Local');
  }

  if ('tipo' in dados) {
    payload.tipo = textoObrigatorio(dados.tipo, 'Tipo');
  }

  if ('descricao' in dados) {
    payload.descricao = textoObrigatorio(dados.descricao, 'Descrição');
  }

  const { data, error } = await obterSupabase()
    .from('ocorrencia')
    .update(payload)
    .eq('id', id)
    .select('id, data, hora, local, tipo, descricao, registada_por, criada_em')
    .maybeSingle();

  if (error) {
    converterErro('Não foi possível actualizar a ocorrência', error);
  }

  if (!data) {
    throw new Error(
      'A ocorrência não foi encontrada ou não tens permissão para a actualizar.',
    );
  }

  return data as OcorrenciaRow;
}

/** UPDATE: associa alunos adicionais a uma ocorrência existente. */
export async function associarAlunosOcorrencia(
  ocorrenciaId: number,
  alunoIds: number[],
): Promise<void> {
  validarId(ocorrenciaId, 'ocorrência');

  const ids = validarListaAlunos(alunoIds);
  const client = obterSupabase();

  const { data: existentes, error: existentesError } = await client
    .from('aluno_ocorrencia')
    .select('aluno_id')
    .eq('ocorrencia_id', ocorrenciaId)
    .in('aluno_id', ids);

  if (existentesError) {
    converterErro(
      'Não foi possível verificar os alunos já associados',
      existentesError,
    );
  }

  const jaAssociados = new Set(
    (existentes ?? []).map((r) => r.aluno_id as number),
  );

  const novos = ids.filter((id) => !jaAssociados.has(id));

  if (!novos.length) {
    throw new Error(
      'Todos os alunos seleccionados já estão associados a esta ocorrência.',
    );
  }

  const { error } = await client
    .from('aluno_ocorrencia')
    .insert(
      novos.map((aluno_id) => ({
        aluno_id,
        ocorrencia_id: ocorrenciaId,
      })),
    );

  if (error) {
    converterErro(
      'Não foi possível associar os alunos à ocorrência',
      error,
    );
  }
}

/** DELETE: remove a associação de um aluno, sem apagar o aluno nem a ocorrência. */
export async function removerAlunoOcorrencia(
  ocorrenciaId: number,
  alunoId: number,
): Promise<void> {
  validarId(ocorrenciaId, 'ocorrência');
  validarId(alunoId, 'aluno');

  const { error, count } = await obterSupabase()
    .from('aluno_ocorrencia')
    .delete({ count: 'exact' })
    .eq('ocorrencia_id', ocorrenciaId)
    .eq('aluno_id', alunoId);

  if (error) {
    converterErro(
      'Não foi possível remover o aluno da ocorrência',
      error,
    );
  }

  if (count === 0) {
    throw new Error(
      'A associação entre o aluno e a ocorrência não foi encontrada ou não tens permissão para a remover.',
    );
  }
}

/** CREATE: adiciona uma testemunha/interveniente a uma ocorrência existente. */
export async function adicionarParticipanteOcorrencia(
  ocorrenciaId: number,
  participante: ParticipanteOcorrenciaInput,
): Promise<ParticipanteOcorrencia> {
  validarId(ocorrenciaId, 'ocorrência');

  const [validado] = validarParticipantes([participante]);
  const client = obterSupabase();

  let nome = validado.nome;

  if (validado.utilizador_id) {
    const { data: utilizador, error } = await client
      .from('utilizador')
      .select('nome')
      .eq('id', validado.utilizador_id)
      .maybeSingle();

    if (error) {
      converterErro(
        'Não foi possível validar o utilizador participante',
        error,
      );
    }

    if (!utilizador) {
      throw new Error(
        'O utilizador seleccionado não existe ou não está acessível.',
      );
    }

    nome = utilizador.nome as string;
  }

  const { data, error } = await client
    .from('participante')
    .insert({
      ocorrencia_id: ocorrenciaId,
      utilizador_id: validado.utilizador_id ?? null,
      nome,
      papel: validado.papel,
    })
    .select('id, ocorrencia_id, utilizador_id, nome, papel')
    .single();

  if (error) {
    converterErro('Não foi possível adicionar o participante', error);
  }

  return data as ParticipanteOcorrencia;
}

/** UPDATE: altera o nome e/ou papel de um participante existente. */
export async function atualizarParticipanteOcorrencia(
  participanteId: number,
  dados: Partial<Pick<ParticipanteOcorrenciaInput, 'nome' | 'papel'>>,
): Promise<ParticipanteOcorrencia> {
  validarId(participanteId, 'participante');

  if (!dados || Object.keys(dados).length === 0) {
    throw new Error(
      'Indica o que pretendes alterar no participante.',
    );
  }

  const payload: Record<string, string> = {};

  if ('nome' in dados) {
    payload.nome = textoObrigatorio(
      dados.nome,
      'Nome do participante',
    );
  }

  if ('papel' in dados) {
    if (
      dados.papel !== 'testemunha' &&
      dados.papel !== 'interveniente'
    ) {
      throw new Error(
        'O papel deve ser testemunha ou interveniente.',
      );
    }

    payload.papel = dados.papel;
  }

  const { data, error } = await obterSupabase()
    .from('participante')
    .update(payload)
    .eq('id', participanteId)
    .select('id, ocorrencia_id, utilizador_id, nome, papel')
    .maybeSingle();

  if (error) {
    converterErro(
      'Não foi possível actualizar o participante',
      error,
    );
  }

  if (!data) {
    throw new Error(
      'O participante não foi encontrado ou não tens permissão para o actualizar.',
    );
  }

  return data as ParticipanteOcorrencia;
}

/** DELETE: remove uma testemunha/interveniente de uma ocorrência. */
export async function removerParticipanteOcorrencia(
  participanteId: number,
): Promise<void> {
  validarId(participanteId, 'participante');

  const { error, count } = await obterSupabase()
    .from('participante')
    .delete({ count: 'exact' })
    .eq('id', participanteId);

  if (error) {
    converterErro(
      'Não foi possível remover o participante',
      error,
    );
  }

  if (count === 0) {
    throw new Error(
      'O participante não foi encontrado ou não tens permissão para o remover.',
    );
  }
}

/** DELETE: elimina uma ocorrência. As associações são eliminadas por ON DELETE CASCADE. */
export async function eliminarOcorrencia(
  id: number,
): Promise<void> {
  validarId(id, 'ocorrência');

  const { error, count } = await obterSupabase()
    .from('ocorrencia')
    .delete({ count: 'exact' })
    .eq('id', id);

  if (error) {
    converterErro('Não foi possível eliminar a ocorrência', error);
  }

  if (count === 0) {
    throw new Error(
      'A ocorrência não foi encontrada ou não tens permissão para a eliminar.',
    );
  }
}


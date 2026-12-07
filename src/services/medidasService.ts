import { supabase } from '../lib/supabase';

export const ESTADOS_MEDIDA = [
  'aplicada',
  'em cumprimento',
  'cumprida',
] as const;

export type EstadoMedida = (typeof ESTADOS_MEDIDA)[number];

export interface AlunoOcorrenciaMedida {
  id: number;
  aluno_id: number;
  ocorrencia_id: number;
  aluno_nome: string;
  numero_processo: string;
  ocorrencia_data: string;
  ocorrencia_tipo: string;
  ocorrencia_local: string;
}

export interface MedidaRow {
  id: number;
  aluno_ocorrencia_id: number;
  descricao: string;
  data: string;
  estado: EstadoMedida;
  aluno_nome: string;
  numero_processo: string;
  ocorrencia_id: number;
  ocorrencia_tipo: string;
}

interface AlunoOcorrenciaRow {
  id: number;
  aluno_id: number;
  ocorrencia_id: number;
}

interface AlunoBasicoRow {
  id: number;
  nome: string;
  numero_processo: string;
}

interface OcorrenciaBasicaRow {
  id: number;
  data: string;
  tipo: string;
  local: string;
}

interface MedidaBaseRow {
  id: number;
  aluno_ocorrencia_id: number;
  descricao: string;
  data: string;
  estado: EstadoMedida;
}

function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifique as credenciais no ficheiro .env.',
    );
  }
  return supabase;
}

function validarData(data: string): string {
  const valor = data.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error('Indique uma data válida para a medida.');
  }

  const dataValidada = new Date(`${valor}T00:00:00Z`);
  if (
    Number.isNaN(dataValidada.getTime()) ||
    dataValidada.toISOString().slice(0, 10) !== valor
  ) {
    throw new Error('Indique uma data válida para a medida.');
  }
  return valor;
}

export async function listarDadosMedidas(): Promise<{
  associacoes: AlunoOcorrenciaMedida[];
  medidas: MedidaRow[];
}> {
  const client = obterSupabase();
  const ligacoesResult = await client
    .from('aluno_ocorrencia')
    .select('id, aluno_id, ocorrencia_id');

  if (ligacoesResult.error) {
    throw new Error(
      `Não foi possível carregar os alunos envolvidos: ${ligacoesResult.error.message}`,
    );
  }

  const ligacoes = (ligacoesResult.data ?? []) as AlunoOcorrenciaRow[];
  if (ligacoes.length === 0) {
    return { associacoes: [], medidas: [] };
  }

  const [alunosResult, ocorrenciasResult, medidasResult] = await Promise.all([
    client.from('aluno').select('id, nome, numero_processo'),
    client.from('ocorrencia').select('id, data, tipo, local'),
    client
      .from('medida')
      .select('id, aluno_ocorrencia_id, descricao, data, estado')
      .order('data', { ascending: false }),
  ]);

  if (alunosResult.error) {
    throw new Error(`Não foi possível carregar os alunos: ${alunosResult.error.message}`);
  }
  if (ocorrenciasResult.error) {
    throw new Error(
      `Não foi possível carregar as ocorrências: ${ocorrenciasResult.error.message}`,
    );
  }
  if (medidasResult.error) {
    throw new Error(`Não foi possível carregar as medidas: ${medidasResult.error.message}`);
  }

  const alunosPorId = new Map<number, AlunoBasicoRow>(
    ((alunosResult.data ?? []) as AlunoBasicoRow[]).map((aluno) => [aluno.id, aluno]),
  );
  const ocorrenciasPorId = new Map<number, OcorrenciaBasicaRow>(
    ((ocorrenciasResult.data ?? []) as OcorrenciaBasicaRow[]).map((ocorrencia) => [
      ocorrencia.id,
      ocorrencia,
    ]),
  );
  const associacoes = ligacoes.flatMap((ligacao) => {
    const aluno = alunosPorId.get(ligacao.aluno_id);
    const ocorrencia = ocorrenciasPorId.get(ligacao.ocorrencia_id);
    if (!aluno || !ocorrencia) return [];
    return [{
      ...ligacao,
      aluno_nome: aluno.nome,
      numero_processo: aluno.numero_processo,
      ocorrencia_data: ocorrencia.data,
      ocorrencia_tipo: ocorrencia.tipo,
      ocorrencia_local: ocorrencia.local,
    }];
  });
  const associacoesPorId = new Map<number, AlunoOcorrenciaMedida>(
    associacoes.map((associacao) => [associacao.id, associacao]),
  );
  const medidas = ((medidasResult.data ?? []) as MedidaBaseRow[]).flatMap((medida) => {
    const associacao = associacoesPorId.get(medida.aluno_ocorrencia_id);
    if (!associacao) return [];
    return [{
      ...medida,
      aluno_nome: associacao.aluno_nome,
      numero_processo: associacao.numero_processo,
      ocorrencia_id: associacao.ocorrencia_id,
      ocorrencia_tipo: associacao.ocorrencia_tipo,
    }];
  });

  return { associacoes, medidas };
}

export async function criarMedida(dados: {
  alunoOcorrenciaId: number;
  descricao: string;
  data: string;
  estado: EstadoMedida;
}): Promise<void> {
  const client = obterSupabase();
  const descricao = dados.descricao.trim();
  if (!descricao) {
    throw new Error('A descrição da medida é obrigatória.');
  }
  if (!Number.isInteger(dados.alunoOcorrenciaId) || dados.alunoOcorrenciaId <= 0) {
    throw new Error('Seleccione um aluno envolvido numa ocorrência.');
  }
  if (!ESTADOS_MEDIDA.includes(dados.estado)) {
    throw new Error('Seleccione um estado válido para a medida.');
  }

  const { error } = await client.from('medida').insert({
    aluno_ocorrencia_id: dados.alunoOcorrenciaId,
    descricao,
    data: validarData(dados.data),
    estado: dados.estado,
  });

  if (error) {
    throw new Error(`Não foi possível registar a medida: ${error.message}`);
  }
}

export async function atualizarEstadoMedida(
  medidaId: number,
  estado: EstadoMedida,
): Promise<void> {
  if (!Number.isInteger(medidaId) || medidaId <= 0) {
    throw new Error('O identificador da medida é inválido.');
  }
  if (!ESTADOS_MEDIDA.includes(estado)) {
    throw new Error('Seleccione um estado válido para a medida.');
  }

  const { error } = await obterSupabase()
    .from('medida')
    .update({ estado })
    .eq('id', medidaId)
    .select('id')
    .single();

  if (error) {
    throw new Error(`Não foi possível actualizar o estado da medida: ${error.message}`);
  }
}

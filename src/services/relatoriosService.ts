import { supabase } from '../lib/supabase';
import { listarTurmas, type TurmaRow } from './turmasService';

/** Filtros opcionais para delimitar o período do relatório. */
export interface FiltrosRelatorioOcorrencias {
  dataInicio?: string;
  dataFim?: string;
}

/** Total de ocorrências distintas associadas a uma turma. */
export interface ResumoOcorrenciasTurma {
  turma: TurmaRow;
  totalOcorrencias: number;
}

/** Resultado agregado do relatório de ocorrências por turma (RF12). */
export interface RelatorioOcorrenciasPorTurma {
  periodo: {
    dataInicio: string | null;
    dataFim: string | null;
  };
  totalOcorrenciasDistintas: number;
  totalTurmas: number;
  turmas: ResumoOcorrenciasTurma[];
}

interface AlunoRelatorioRow {
  id: number;
  turma_id: number;
}

interface LigacaoRelatorioRow {
  aluno_id: number;
  ocorrencia_id: number;
}

interface OcorrenciaRelatorioRow {
  id: number;
  data: string;
}

const TAMANHO_PAGINA = 1000;
const TAMANHO_LOTE_IDS = 500;

function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifica as credenciais no ficheiro .env.',
    );
  }
  return supabase;
}

function validarDataFiltro(data: string | undefined, campo: string): string | undefined {
  if (data === undefined || data.trim() === '') return undefined;

  const valor = data.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error(`${campo} deve estar no formato AAAA-MM-DD.`);
  }

  const dataConvertida = new Date(`${valor}T00:00:00.000Z`);
  if (
    Number.isNaN(dataConvertida.getTime()) ||
    dataConvertida.toISOString().slice(0, 10) !== valor
  ) {
    throw new Error(`${campo} não é uma data válida.`);
  }

  return valor;
}

function validarFiltros(filtros: FiltrosRelatorioOcorrencias) {
  const dataInicio = validarDataFiltro(filtros.dataInicio, 'A data inicial');
  const dataFim = validarDataFiltro(filtros.dataFim, 'A data final');

  if (dataInicio && dataFim && dataInicio > dataFim) {
    throw new Error('A data inicial não pode ser posterior à data final.');
  }

  return { dataInicio, dataFim };
}

/**
 * Faz paginação explícita para não depender do limite padrão de linhas do PostgREST.
 * A consulta continua sujeita às políticas RLS do utilizador autenticado.
 */
async function buscarTodasAsPaginas<T>(
  buscarPagina: (inicio: number, fim: number) => Promise<{
    data: T[] | null;
    error: { message: string } | null;
  }>,
  mensagemErro: string,
): Promise<T[]> {
  const resultados: T[] = [];

  for (let inicio = 0; ; inicio += TAMANHO_PAGINA) {
    const { data, error } = await buscarPagina(inicio, inicio + TAMANHO_PAGINA - 1);
    if (error) {
      throw new Error(`${mensagemErro}: ${error.message}`);
    }

    const pagina = data ?? [];
    resultados.push(...pagina);

    if (pagina.length < TAMANHO_PAGINA) break;
  }

  return resultados;
}

/**
 * Gera o resumo simples de ocorrências por turma (RF12).
 *
 * Regra de contagem: uma ocorrência conta uma única vez em cada turma envolvida,
 * mesmo que tenha vários alunos dessa mesma turma associados à ocorrência.
 * Se a ocorrência envolver alunos de turmas diferentes, conta uma vez em cada turma.
 * Turmas sem ocorrências no período são devolvidas com total zero.
 *
 * O acesso aos registos é controlado pelas políticas RLS do Supabase. No módulo
 * da aplicação, esta funcionalidade deve ser apresentada ao Coordenador de Turno.
 */
export async function gerarRelatorioOcorrenciasPorTurma(
  filtros: FiltrosRelatorioOcorrencias = {},
): Promise<RelatorioOcorrenciasPorTurma> {
  const client = obterSupabase();
  const periodo = validarFiltros(filtros);

  const [turmas, alunos, ocorrencias] = await Promise.all([
    listarTurmas(),
    buscarTodasAsPaginas<AlunoRelatorioRow>(
      async (inicio, fim) =>
        client
          .from('aluno')
          .select('id, turma_id')
          .order('id')
          .range(inicio, fim),
      'Não foi possível carregar os alunos para o relatório',
    ),
    buscarTodasAsPaginas<OcorrenciaRelatorioRow>(
      async (inicio, fim) => {
        let query = client
          .from('ocorrencia')
          .select('id, data')
          .order('id');

        if (periodo.dataInicio) query = query.gte('data', periodo.dataInicio);
        if (periodo.dataFim) query = query.lte('data', periodo.dataFim);

        return query.range(inicio, fim);
      },
      'Não foi possível carregar as ocorrências do período',
    ),
  ]);

  const totalPorTurma = new Map<number, Set<number>>();
  for (const turma of turmas) totalPorTurma.set(turma.id, new Set<number>());

  const turmaPorAluno = new Map<number, number>(
    alunos.map((aluno) => [aluno.id, aluno.turma_id]),
  );

  const ocorrenciaIds = ocorrencias.map((ocorrencia) => ocorrencia.id);
  const ocorrenciasValidas = new Set(ocorrenciaIds);

  // Consulta as associações em lotes para evitar limites excessivos no filtro IN.
  for (let inicio = 0; inicio < ocorrenciaIds.length; inicio += TAMANHO_LOTE_IDS) {
    const lote = ocorrenciaIds.slice(inicio, inicio + TAMANHO_LOTE_IDS);

    const ligacoes = await buscarTodasAsPaginas<LigacaoRelatorioRow>(
      async (paginaInicio, paginaFim) =>
        client
          .from('aluno_ocorrencia')
          .select('aluno_id, ocorrencia_id')
          .in('ocorrencia_id', lote)
          .order('ocorrencia_id')
          .range(paginaInicio, paginaFim),
      'Não foi possível carregar as associações entre alunos e ocorrências',
    );

    for (const ligacao of ligacoes) {
      if (!ocorrenciasValidas.has(ligacao.ocorrencia_id)) continue;

      const turmaId = turmaPorAluno.get(ligacao.aluno_id);
      if (turmaId === undefined) continue;

      // Set impede contar duas vezes a mesma ocorrência na mesma turma.
      totalPorTurma.get(turmaId)?.add(ligacao.ocorrencia_id);
    }
  }

  const resumoTurmas = turmas
    .map((turma) => ({
      turma,
      totalOcorrencias: totalPorTurma.get(turma.id)?.size ?? 0,
    }))
    .sort((a, b) => {
      const comparacaoAno = a.turma.ano_classe.localeCompare(b.turma.ano_classe, 'pt');
      return comparacaoAno !== 0
        ? comparacaoAno
        : a.turma.nome.localeCompare(b.turma.nome, 'pt');
    });

  return {
    periodo: {
      dataInicio: periodo.dataInicio ?? null,
      dataFim: periodo.dataFim ?? null,
    },
    // Total global sem duplicar ocorrências que envolvam mais de uma turma.
    totalOcorrenciasDistintas: ocorrencias.length,
    totalTurmas: turmas.length,
    turmas: resumoTurmas,
  };
}


import { supabase } from '../lib/supabase';
import {
  consultarAluno,
  listarAlunos,
  pesquisarAlunos,
  type AlunoRow,
} from './alunosService';
import { listarTurmas, type TurmaRow } from './turmasService';

export type EstadoMedida = 'aplicada' | 'em cumprimento' | 'cumprida';
export type PapelParticipante = 'testemunha' | 'interveniente';

export interface MedidaHistorico {
  id: number;
  aluno_ocorrencia_id: number;
  descricao: string;
  data: string;
  estado: EstadoMedida;
}

export interface ParticipanteHistorico {
  id: number;
  utilizador_id: string | null;
  nome: string;
  perfil: string | null;
  papel: PapelParticipante;
}

export interface OutroAlunoEnvolvido {
  id: number;
  nome: string;
  numero_processo: string;
}

export interface OcorrenciaHistorico {
  id: number;
  aluno_ocorrencia_id: number;
  data: string;
  hora: string | null;
  local: string;
  tipo: string;
  descricao: string;
  registada_por: string;
  registada_por_nome: string;
  criada_em: string;
  outros_alunos: OutroAlunoEnvolvido[];
  participantes: ParticipanteHistorico[];
  medidas: MedidaHistorico[];
}

export interface ResumoHistorico {
  total_ocorrencias: number;
  total_medidas: number;
  medidas_aplicadas: number;
  medidas_em_cumprimento: number;
  medidas_cumpridas: number;
}

export interface HistoricoAlunoCompleto {
  aluno: AlunoRow;
  turma: TurmaRow | null;
  resumo: ResumoHistorico;
  ocorrencias: OcorrenciaHistorico[];
}

export interface AlunoResumoHistorico {
  aluno: AlunoRow;
  turma: TurmaRow | null;
}

interface AlunoOcorrenciaRow {
  id: number;
  aluno_id: number;
  ocorrencia_id: number;
}

interface OcorrenciaRow {
  id: number;
  data: string;
  hora: string | null;
  local: string;
  tipo: string;
  descricao: string;
  registada_por: string;
  criada_em: string;
}

interface ParticipanteRow {
  id: number;
  ocorrencia_id: number;
  utilizador_id: string | null;
  nome: string;
  papel: PapelParticipante;
}

interface UtilizadorBasicoRow {
  id: string;
  nome: string;
  perfil: string;
}

function obterSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase não está configurado. Verifique as credenciais no ficheiro .env.',
    );
  }

  return supabase;
}

function criarResumoVazio(): ResumoHistorico {
  return {
    total_ocorrencias: 0,
    total_medidas: 0,
    medidas_aplicadas: 0,
    medidas_em_cumprimento: 0,
    medidas_cumpridas: 0,
  };
}

/**
 * Compara duas ocorrências para apresentar sempre da mais recente
 * para a mais antiga (data DESC, hora DESC e criação DESC).
 */
function compararOcorrenciasDesc(
  a: OcorrenciaHistorico,
  b: OcorrenciaHistorico,
): number {
  if (a.data !== b.data) {
    return b.data.localeCompare(a.data);
  }

  const horaA = a.hora ?? '00:00:00';
  const horaB = b.hora ?? '00:00:00';

  if (horaA !== horaB) {
    return horaB.localeCompare(horaA);
  }

  return b.criada_em.localeCompare(a.criada_em);
}

/**
 * Lista alunos com pesquisa por nome ou número de processo
 * e filtro opcional por turma.
 *
 * Respeita automaticamente as políticas RLS.
 */
export async function listarAlunosParaHistorico(
  termo = '',
  turmaId?: number,
): Promise<{ alunos: AlunoResumoHistorico[]; turmas: TurmaRow[] }> {
  const [alunosBase, turmas] = await Promise.all([
    termo.trim() ? pesquisarAlunos(termo) : listarAlunos(turmaId),
    listarTurmas(),
  ]);

  const alunosFiltrados =
    turmaId !== undefined
      ? alunosBase.filter((aluno) => aluno.turma_id === turmaId)
      : alunosBase;

  const turmasPorId = new Map<number, TurmaRow>(
    turmas.map((t) => [t.id, t]),
  );

  return {
    turmas,
    alunos: alunosFiltrados.map((aluno) => ({
      aluno,
      turma: turmasPorId.get(aluno.turma_id) ?? null,
    })),
  };
}

/**
 * Consulta o histórico individual completo de um aluno (RF08):
 * - dados do aluno e da sua turma;
 * - todas as ocorrências em que esteve envolvido;
 * - testemunhas e intervenientes com ou sem conta;
 * - outros alunos envolvidos em cada ocorrência;
 * - medidas aplicadas e resumo por estado.
 */
export async function consultarHistoricoAluno(
  alunoId: number,
): Promise<HistoricoAlunoCompleto> {
  if (!Number.isInteger(alunoId) || alunoId <= 0) {
    throw new Error('O identificador do aluno é inválido.');
  }

  const client = obterSupabase();

  // 1. Consultar aluno e respectiva turma.
  const aluno = await consultarAluno(alunoId);

  const [turmaResult, ligacoesResult] = await Promise.all([
    client
      .from('turma')
      .select('id, nome, ano_classe, curso, arquivada, professor_id')
      .eq('id', aluno.turma_id)
      .maybeSingle(),

    client
      .from('aluno_ocorrencia')
      .select('id, aluno_id, ocorrencia_id')
      .eq('aluno_id', alunoId),
  ]);

  if (turmaResult.error) {
    throw new Error(
      `Não foi possível carregar a turma do aluno: ${turmaResult.error.message}`,
    );
  }

  if (ligacoesResult.error) {
    throw new Error(
      `Não foi possível consultar as ocorrências do aluno: ${ligacoesResult.error.message}`,
    );
  }

  const turma = (turmaResult.data ?? null) as TurmaRow | null;

  const ligacoesAluno = (ligacoesResult.data ??
    []) as AlunoOcorrenciaRow[];

  if (ligacoesAluno.length === 0) {
    return {
      aluno,
      turma,
      resumo: criarResumoVazio(),
      ocorrencias: [],
    };
  }

  const alunoOcorrenciaIds = ligacoesAluno.map((l) => l.id);

  const ocorrenciaIds = [
    ...new Set(ligacoesAluno.map((l) => l.ocorrencia_id)),
  ];

  const ligacaoPorOcorrencia = new Map<number, number>(
    ligacoesAluno.map((l) => [l.ocorrencia_id, l.id]),
  );

  // 2. Consultar ocorrências, medidas, participantes e outros alunos.
  const [
    ocorrenciasRes,
    medidasRes,
    participantesRes,
    todasLigacoesRes,
  ] = await Promise.all([
    client
      .from('ocorrencia')
      .select(
        'id, data, hora, local, tipo, descricao, registada_por, criada_em',
      )
      .in('id', ocorrenciaIds),

    client
      .from('medida')
      .select('id, aluno_ocorrencia_id, descricao, data, estado')
      .in('aluno_ocorrencia_id', alunoOcorrenciaIds)
      .order('data', { ascending: false }),

    // IMPORTANTE:
    // Agora também consultamos nome.
    // utilizador_id pode ser NULL para pessoas externas.
    client
      .from('participante')
      .select('id, ocorrencia_id, utilizador_id, nome, papel')
      .in('ocorrencia_id', ocorrenciaIds),

    client
      .from('aluno_ocorrencia')
      .select('id, aluno_id, ocorrencia_id')
      .in('ocorrencia_id', ocorrenciaIds)
      .neq('aluno_id', alunoId),
  ]);

  if (ocorrenciasRes.error) {
    throw new Error(
      `Não foi possível carregar as ocorrências: ${ocorrenciasRes.error.message}`,
    );
  }

  if (medidasRes.error) {
    throw new Error(
      `Não foi possível carregar as medidas: ${medidasRes.error.message}`,
    );
  }

  if (participantesRes.error) {
    throw new Error(
      `Não foi possível carregar testemunhas e intervenientes: ${participantesRes.error.message}`,
    );
  }

  if (todasLigacoesRes.error) {
    throw new Error(
      `Não foi possível consultar os outros alunos envolvidos: ${todasLigacoesRes.error.message}`,
    );
  }

  const ocorrenciasRaw = (ocorrenciasRes.data ??
    []) as OcorrenciaRow[];

  const medidasRaw = (medidasRes.data ??
    []) as MedidaHistorico[];

  const participantesRaw = (participantesRes.data ??
    []) as ParticipanteRow[];

  const outrasLigacoesRaw = (todasLigacoesRes.data ??
    []) as AlunoOcorrenciaRow[];

  // 3. Obter IDs dos utilizadores que precisamos de consultar.
  // Participantes externos têm utilizador_id NULL e não entram nesta consulta.
  const utilizadorIds = [
    ...new Set(
      [
        ...ocorrenciasRaw.map((o) => o.registada_por),
        ...participantesRaw.map((p) => p.utilizador_id),
      ].filter((id): id is string => typeof id === 'string' && id.length > 0),
    ),
  ];

  const outrosAlunoIds = [
    ...new Set(outrasLigacoesRaw.map((l) => l.aluno_id)),
  ];

  const [utilizadoresRes, outrosAlunosRes] = await Promise.all([
    utilizadorIds.length > 0
      ? client
          .from('utilizador')
          .select('id, nome, perfil')
          .in('id', utilizadorIds)
      : Promise.resolve({
          data: [] as UtilizadorBasicoRow[],
          error: null,
        }),

    outrosAlunoIds.length > 0
      ? client
          .from('aluno')
          .select('id, nome, numero_processo')
          .in('id', outrosAlunoIds)
      : Promise.resolve({
          data: [] as OutroAlunoEnvolvido[],
          error: null,
        }),
  ]);

  // Se a consulta de utilizadores não estiver disponível por causa
  // das permissões, continuamos a usar o nome guardado em participante.
  const utilizadoresPorId = new Map<string, UtilizadorBasicoRow>(
    ((utilizadoresRes.data ?? []) as UtilizadorBasicoRow[]).map((u) => [
      u.id,
      u,
    ]),
  );

  const outrosAlunosPorId = new Map<number, OutroAlunoEnvolvido>(
    ((outrosAlunosRes.data ?? []) as OutroAlunoEnvolvido[]).map((a) => [
      a.id,
      a,
    ]),
  );

  // 4. Agrupar medidas por associação aluno-ocorrência.
  const medidasPorLigacao = new Map<number, MedidaHistorico[]>();

  for (const medida of medidasRaw) {
    const lista =
      medidasPorLigacao.get(medida.aluno_ocorrencia_id) ?? [];

    lista.push(medida);
    medidasPorLigacao.set(medida.aluno_ocorrencia_id, lista);
  }

  // 5. Agrupar participantes por ocorrência.
  const participantesPorOcorrencia = new Map<
    number,
    ParticipanteHistorico[]
  >();

  for (const part of participantesRaw) {
    const utilizador = part.utilizador_id
      ? utilizadoresPorId.get(part.utilizador_id)
      : undefined;

    const lista =
      participantesPorOcorrencia.get(part.ocorrencia_id) ?? [];

    lista.push({
      id: part.id,
      utilizador_id: part.utilizador_id,

      // O nome vem directamente da tabela participante.
      // Assim funciona com pessoas com conta e sem conta.
      nome: part.nome || utilizador?.nome || 'Nome não disponível',

      perfil: utilizador?.perfil ?? null,
      papel: part.papel,
    });

    participantesPorOcorrencia.set(part.ocorrencia_id, lista);
  }

  // 6. Agrupar outros alunos por ocorrência.
  const outrosAlunosPorOcorrencia = new Map<
    number,
    OutroAlunoEnvolvido[]
  >();

  for (const ligacao of outrasLigacoesRaw) {
    const outro = outrosAlunosPorId.get(ligacao.aluno_id);

    if (!outro) continue;

    const lista =
      outrosAlunosPorOcorrencia.get(ligacao.ocorrencia_id) ?? [];

    if (!lista.some((item) => item.id === outro.id)) {
      lista.push(outro);
    }

    outrosAlunosPorOcorrencia.set(ligacao.ocorrencia_id, lista);
  }

  // 7. Montar lista de ocorrências.
  const ocorrencias: OcorrenciaHistorico[] = ocorrenciasRaw
    .map((ocorrencia) => {
      const alunoOcorrenciaId =
        ligacaoPorOcorrencia.get(ocorrencia.id) ?? 0;

      const autor = utilizadoresPorId.get(
        ocorrencia.registada_por,
      );

      const medidas =
        medidasPorLigacao.get(alunoOcorrenciaId) ?? [];

      return {
        id: ocorrencia.id,
        aluno_ocorrencia_id: alunoOcorrenciaId,
        data: ocorrencia.data,
        hora: ocorrencia.hora,
        local: ocorrencia.local,
        tipo: ocorrencia.tipo,
        descricao: ocorrencia.descricao,
        registada_por: ocorrencia.registada_por,
        registada_por_nome:
          autor?.nome ?? 'Coordenador / Docente',
        criada_em: ocorrencia.criada_em,

        outros_alunos:
          outrosAlunosPorOcorrencia.get(ocorrencia.id) ?? [],

        participantes:
          participantesPorOcorrencia.get(ocorrencia.id) ?? [],

        medidas,
      };
    })
    .sort(compararOcorrenciasDesc);

  // 8. Calcular resumo do histórico.
  const resumo: ResumoHistorico = {
    total_ocorrencias: ocorrencias.length,
    total_medidas: medidasRaw.length,

    medidas_aplicadas: medidasRaw.filter(
      (m) => m.estado === 'aplicada',
    ).length,

    medidas_em_cumprimento: medidasRaw.filter(
      (m) => m.estado === 'em cumprimento',
    ).length,

    medidas_cumpridas: medidasRaw.filter(
      (m) => m.estado === 'cumprida',
    ).length,
  };

  return {
    aluno,
    turma,
    resumo,
    ocorrencias,
  };
}


export type PerfilUtilizador = 'coordenador' | 'professor' | 'administrador';

export const PERFIL_LABELS: Record<PerfilUtilizador, string> = {
  coordenador: 'Coordenador de Turno',
  professor: 'Professor',
  administrador: 'Administrador',
};

export const PERFIL_DESCRICAO: Record<PerfilUtilizador, string> = {
  coordenador:
    'Acesso completo: gerir turmas e alunos, registar ocorrências e testemunhas, aplicar medidas, consultar históricos e gerar relatórios por turma.',
  professor:
    'Acesso limitado às suas turmas: registar ocorrências e consultar o histórico dos seus alunos.',
  administrador:
    'Acesso completo ao sistema e gestão de perfis e permissões.',
};

const TODOS_PERFIS: PerfilUtilizador[] = ['coordenador', 'professor', 'administrador'];
const GESTAO_ESCOLAR: PerfilUtilizador[] = ['coordenador', 'administrador'];

/**
 * Matriz central de controlo de acesso por rota (RF01).
 * Alinhada com o README.md (secção 7.2) e com as políticas RLS de supabase/schema.sql.
 */
export const ROUTE_PERMISSIONS: Record<string, PerfilUtilizador[]> = {
  '/': TODOS_PERFIS,
  '/turmas': GESTAO_ESCOLAR,
  '/alunos': GESTAO_ESCOLAR,
  '/ocorrencias': TODOS_PERFIS,
  '/medidas': GESTAO_ESCOLAR,
  '/historico': TODOS_PERFIS,
  '/relatorios': ['coordenador'],
};

export function canAccessRoute(perfil: PerfilUtilizador, path: string): boolean {
  const allowed = ROUTE_PERMISSIONS[path];
  if (!allowed) {
    return false;
  }
  return allowed.includes(perfil);
}

export function canManageTurmas(perfil: PerfilUtilizador): boolean {
  return GESTAO_ESCOLAR.includes(perfil);
}

export function canManageAlunos(perfil: PerfilUtilizador): boolean {
  return GESTAO_ESCOLAR.includes(perfil);
}

export function canManageMedidas(perfil: PerfilUtilizador): boolean {
  return GESTAO_ESCOLAR.includes(perfil);
}

export function canRegisterOcorrencia(perfil: PerfilUtilizador): boolean {
  return TODOS_PERFIS.includes(perfil);
}

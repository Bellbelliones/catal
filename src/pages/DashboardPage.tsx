import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { canAccessRoute, PERFIL_DESCRICAO, PERFIL_LABELS } from '../lib/permissions';

const modulos = [
  {
    id: 'M2 · Issue #2',
    titulo: 'Gestão de Turmas',
    descricao: 'Criar, editar, listar e arquivar turmas escolares.',
    to: '/turmas',
  },
  {
    id: 'M2 · Issue #3',
    titulo: 'Gestão de Alunos',
    descricao: 'Registar alunos ligados a uma turma e pesquisar por nome ou nº de processo.',
    to: '/alunos',
  },
  {
    id: 'M3 · Issues #4 e #5',
    titulo: 'Ocorrências e Testemunhas',
    descricao: 'Registar incidentes com vários alunos envolvidos, testemunhas e intervenientes.',
    to: '/ocorrencias',
  },
  {
    id: 'M4 · Issue #6',
    titulo: 'Medidas Aplicadas',
    descricao: 'Registar decisões disciplinares por aluno e acompanhar o seu estado.',
    to: '/medidas',
  },
  {
    id: 'M5 · Issue #7',
    titulo: 'Histórico do Aluno',
    descricao: 'Consultar todas as ocorrências e medidas individuais ordenadas por data.',
    to: '/historico',
  },
  {
    id: 'M6 · Issue #11',
    titulo: 'Relatório de Ocorrências',
    descricao: 'Consultar todas as ocorrências e medidas individuais ordenadas por data.',
    to: '/relatorios',
  },
];

export function DashboardPage() {
  const { user, authMode } = useAuth();

  if (!user) {
    return null;
  }

  const modulosPermitidos = modulos.filter((m) => canAccessRoute(user.perfil, m.to));

  return (
    <section aria-labelledby="titulo-inicio">
      <div className="card">
        <span className="badge">{PERFIL_LABELS[user.perfil]}</span>
        <h1 id="titulo-inicio" style={{ margin: '0.5rem 0 0.3rem' }}>
          Bem-vindo(a), {user.nome}
        </h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {PERFIL_DESCRICAO[user.perfil]}
        </p>npm run dev -- --host 0.0.0.0
        <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
          <strong>E-mail:</strong> {user.email} &middot; <strong>Modo de autenticação:</strong>{' '}
          {authMode === 'supabase' ? 'Supabase Auth' : 'Demonstração local offline'}
        </p>
      </div>

      <div className="grid-cards">
        {modulosPermitidos.map((m) => (
          <article key={m.id} className="card dashboard-card" style={{ marginBottom: 0 }}>
                        
            <h2 style={{ fontSize: '1.05rem', margin: '0.6rem 0 0.35rem' }}>{m.titulo}</h2>
            <p className="muted dashboard-description" style={{ fontSize: '0.9rem', marginTop: 0 }}>
              {m.descricao}
            </p>
            <Link to={m.to} className="btn btn-primary dashboard-action">
              Abrir módulo
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

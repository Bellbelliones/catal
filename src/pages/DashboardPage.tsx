import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const modulos = [
  {
    id: 'M1 · Issue #1',
    titulo: 'Autenticação e Perfis',
    descricao: 'Acesso com palavra-passe e permissões por perfil (Coordenador, Professor, Admin).',
    to: '/login',
  },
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
];

export function DashboardPage() {
  const { user, supabaseReady } = useAuth();

  return (
    <section aria-labelledby="titulo-inicio">
      <div className="card">
        <h1 id="titulo-inicio" style={{ marginTop: 0 }}>
          Caderneta Digital do Coordenador de Turno
        </h1>
        <p className="muted">
          Estrutura base em <strong>React + TypeScript + Supabase</strong> pronta para o
          desenvolvimento dos 5 módulos do Produto Mínimo (MVP).
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>Sessão actual:</strong>{' '}
          {user ? `${user.nome} (${user.perfil})` : 'Não autenticado'}{' '}
          &middot; <strong>Supabase:</strong>{' '}
          {supabaseReady ? 'Configurado' : 'A aguardar .env'}
        </p>
      </div>

      <div className="grid-cards">
        {modulos.map((m) => (
          <article key={m.id} className="card" style={{ marginBottom: 0 }}>
            <span className="badge">{m.id}</span>
            <h2 style={{ fontSize: '1.05rem', margin: '0.6rem 0 0.35rem' }}>{m.titulo}</h2>
            <p className="muted" style={{ fontSize: '0.9rem', marginTop: 0 }}>
              {m.descricao}
            </p>
            <Link to={m.to} className="btn btn-primary">
              Abrir módulo
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

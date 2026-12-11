import { BookOpen, LogOut } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { canAccessRoute, PERFIL_LABELS } from '../lib/permissions';

const navItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/turmas', label: 'Turmas' },
  { to: '/alunos', label: 'Alunos' },
  { to: '/ocorrencias', label: 'Ocorrências' },
  { to: '/medidas', label: 'Medidas' },
  { to: '/historico', label: 'Histórico' },
  { to: '/relatorios', label: 'Relatórios' },
];

export function AppLayout() {
  const { user, supabaseReady, signOut } = useAuth();
  const navigate = useNavigate();

  const visibleNavItems = user
    ? navItems.filter((item) => canAccessRoute(user.perfil, item.to))
    : [];

  async function handleSignOut() {
    await signOut();
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo-principal">
        Saltar para o conteúdo principal
      </a>

      <header className="topbar">
        <NavLink to={user ? '/' : '/login'} className="brand">
          <BookOpen size={20} aria-hidden="true" />
          <span>Caderneta Digital</span>
        </NavLink>

        <nav aria-label="Navegação principal" className="nav-links">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}

          {user ? (
            <button
              type="button"
              className="nav-link"
              onClick={() => void handleSignOut()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                cursor: 'pointer',
                font: 'inherit',
              }}
              aria-label={`Terminar sessão de ${user.nome} (${PERFIL_LABELS[user.perfil]})`}
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sair ({PERFIL_LABELS[user.perfil]})</span>
            </button>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Entrar
            </NavLink>
          )}
        </nav>
      </header>

      <main id="conteudo-principal" className="main-content">
        {!supabaseReady && (
          <div className="alert alert-warning" role="status">
            <strong>Modo local offline (sem ficheiro .env):</strong> a autenticação usa contas
            fictícias locais. Para ligar à base de dados Supabase, copie <code>.env.example</code>{' '}
            para <code>.env</code>.
          </div>
        )}
        <Outlet />
      </main>

      <footer className="footer">
        Caderneta Digital do Coordenador de Turno &middot; ISPTEC (Engenharia de Software I) &middot;
        Apenas dados fictícios em desenvolvimento e demonstração.
      </footer>
    </div>
  );
}

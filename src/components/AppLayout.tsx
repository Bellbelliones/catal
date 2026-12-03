import { BookOpen } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/turmas', label: 'Turmas' },
  { to: '/alunos', label: 'Alunos' },
  { to: '/ocorrencias', label: 'Ocorrências' },
  { to: '/medidas', label: 'Medidas' },
  { to: '/historico', label: 'Histórico' },
  { to: '/login', label: 'Entrar' },
];

export function AppLayout() {
  const { user, supabaseReady, signOut } = useAuth();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo-principal">
        Saltar para o conteúdo principal
      </a>

      <header className="topbar">
        <NavLink to="/" className="brand">
          <BookOpen size={20} aria-hidden="true" />
          <span>Caderneta Digital</span>
        </NavLink>

        <nav aria-label="Navegação principal" className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          {user && (
            <button type="button" className="nav-link" onClick={() => void signOut()}>
              Sair ({user.perfil})
            </button>
          )}
        </nav>
      </header>

      <main id="conteudo-principal" className="main-content">
        {!supabaseReady && (
          <div className="alert alert-warning" role="status">
            <strong>Ambiente base pronto (sem ligação Supabase activa):</strong> copie{' '}
            <code>.env.example</code> para <code>.env</code> e adicione o URL e a chave pública do
            projecto Supabase assim que estiverem disponíveis.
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

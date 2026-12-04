import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PERFIL_LABELS, type PerfilUtilizador } from '../lib/permissions';

interface ProtectedRouteProps {
  allowedProfiles?: PerfilUtilizador[];
  children: ReactNode;
}

/**
 * Protege rotas que exigem autenticação e, opcionalmente, perfis específicos (RF01).
 * - Sem sessão activa: redirecciona para /login preservando a rota pretendida.
 * - Com sessão mas sem permissão: apresenta aviso claro de acesso restrito (403).
 */
export function ProtectedRoute({ allowedProfiles, children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <section className="card" role="status" aria-live="polite">
        <p style={{ margin: 0 }}>A verificar a sua sessão...</p>
      </section>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (allowedProfiles && !allowedProfiles.includes(user.perfil)) {
    return (
      <section
        className="card"
        style={{ maxWidth: 560, margin: '1rem auto' }}
        aria-labelledby="acesso-negado-titulo"
        role="alert"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <ShieldAlert size={22} aria-hidden="true" color="#b91c1c" />
          <h1 id="acesso-negado-titulo" style={{ margin: 0, fontSize: '1.25rem' }}>
            Acesso não permitido para o seu perfil
          </h1>
        </div>

        <p className="muted">
          Iniciou sessão como <strong>{PERFIL_LABELS[user.perfil]}</strong>, mas esta área está
          reservada a:{' '}
          <strong>{allowedProfiles.map((p) => PERFIL_LABELS[p]).join(' ou ')}</strong>.
        </p>

        <p className="muted" style={{ fontSize: '0.9rem' }}>
          Para aceder a esta funcionalidade, termine a sessão e entre com uma conta autorizada, ou
          volte ao painel inicial.
        </p>

        <Link to="/" className="btn btn-primary">
          Voltar ao início
        </Link>
      </section>
    );
  }

  return <>{children}</>;
}

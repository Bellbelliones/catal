import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { signIn, supabaseReady } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Preencha o e-mail e a palavra-passe para iniciar sessão.');
      return;
    }

    setSubmitting(true);
    const result = await signIn(email.trim(), password);
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    navigate('/');
  }

  return (
    <section className="card" style={{ maxWidth: 440, margin: '1rem auto' }} aria-labelledby="login-title">
      <span className="badge">Módulo 1 &middot; Issue #1</span>
      <h1 id="login-title" style={{ margin: '0.6rem 0 0.3rem' }}>
        Iniciar sessão
      </h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Acesso autenticado por perfil (Coordenador, Professor ou Administrador).
      </p>

      {!supabaseReady && (
        <div className="alert alert-warning" role="status">
          Supabase ainda não ligado localmente. Configure o ficheiro <code>.env</code> com as
          chaves do projecto para autenticar.
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '0.85rem' }}>
          <label htmlFor="email" style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
            E-mail (dados fictícios em demo)
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="coordenador@escola.demo"
            required
            style={{ width: '100%', padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid var(--border)' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="password" style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
            Palavra-passe
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Introduza a palavra-passe"
            required
            style={{ width: '100%', padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid var(--border)' }}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
          {submitting ? 'A autenticar...' : 'Entrar'}
        </button>
      </form>
    </section>
  );
}

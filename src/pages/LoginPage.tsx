
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FormField } from '../components/FormField';
import { FormError } from '../components/FormError';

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
    <section
      className="card"
      style={{ maxWidth: 440, margin: '1rem auto' }}
      aria-labelledby="login-title"
    >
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

      <FormError message={error ?? ''} />

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          name="email"
          label="E-mail (dados fictícios em demo)"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="coordenador@escola.demo"
          required
        />

        <FormField
          id="password"
          name="password"
          label="Palavra-passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Introduza a palavra-passe"
          required
        />

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          style={{ width: '100%' }}
        >
          {submitting ? 'A autenticar...' : 'Entrar'}
        </button>
      </form>
    </section>
  );
}

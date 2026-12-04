import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { DEMO_LOCAL_ACCOUNTS, useAuth } from '../context/AuthContext';
import { PERFIL_LABELS } from '../lib/permissions';
import { FormField } from '../components/FormField';
import { FormError } from '../components/FormError';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  const { user, signIn, supabaseReady } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as LocationState | null)?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  function validateFields(): boolean {
    let valid = true;
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError('Introduza o seu endereço de e-mail institucional.');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Formato de e-mail inválido. Exemplo: coordenador.demo@example.com');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Introduza a sua palavra-passe para iniciar sessão.');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('A palavra-passe deve ter pelo menos 6 caracteres.');
      valid = false;
    } else {
      setPasswordError('');
    }

    return valid;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    if (!validateFields()) {
      return;
    }

    setSubmitting(true);
    const result = await signIn(email.trim(), password);
    setSubmitting(false);

    if (result.error) {
      setFormError(result.error);
      return;
    }

    navigate(redirectTo, { replace: true });
  }

  function fillDemoAccount(demoEmail: string, demoPassword: string) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setEmailError('');
    setPasswordError('');
    setFormError('');
  }

  return (
    <section
      className="card"
      style={{ maxWidth: 460, margin: '1rem auto' }}
      aria-labelledby="login-title"
    >
      <span className="badge">Módulo 1 &middot; RF01</span>

      <h1 id="login-title" style={{ margin: '0.6rem 0 0.3rem' }}>
        Iniciar sessão
      </h1>

      <p className="muted" style={{ marginTop: 0 }}>
        Acesso autenticado por palavra-passe e controlado por perfil (Coordenador, Professor ou
        Administrador).
      </p>

      <FormError id="login-form-error" message={formError} />

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          name="email"
          label="E-mail institucional (dados fictícios em demo)"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (emailError) setEmailError('');
          }}
          placeholder="coordenador.demo@example.com"
          error={emailError}
          required
        />

        <FormField
          id="password"
          name="password"
          label="Palavra-passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            if (passwordError) setPasswordError('');
          }}
          placeholder="Introduza a palavra-passe"
          error={passwordError}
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

      {!supabaseReady && (
        <div
          style={{
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border)',
          }}
        >
          <p style={{ margin: '0 0 0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
            Contas fictícias para teste offline (palavra-passe: <code>demo1234</code>):
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {DEMO_LOCAL_ACCOUNTS.map((account) => (
              <button
                key={account.id}
                type="button"
                className="btn"
                style={{
                  background: '#f1f5f9',
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  fontSize: '0.85rem',
                }}
                onClick={() => fillDemoAccount(account.email, account.password)}
              >
                <span>
                  <strong>{PERFIL_LABELS[account.perfil]}:</strong> {account.email}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { PerfilUtilizador } from '../lib/permissions';

export type { PerfilUtilizador } from '../lib/permissions';

export interface UtilizadorAutenticado {
  /** ID de autenticação (auth.users.id no Supabase ou ID fictício em modo offline). */
  id: string;
  /** ID do registo correspondente em public.utilizador (usado em registada_por / professor_id). */
  utilizadorId: string | null;
  nome: string;
  email: string;
  perfil: PerfilUtilizador;
}

interface DemoAccount {
  id: string;
  utilizadorId: string;
  nome: string;
  email: string;
  password: string;
  perfil: PerfilUtilizador;
}

/**
 * Contas estritamente fictícias (alinhadas com supabase/seed.sql) usadas APENAS
 * quando não há ficheiro .env configurado (ex.: demonstração local offline sem internet).
 * Quando o Supabase está activo (.env configurado), a autenticação é 100% feita via Supabase Auth.
 */
export const DEMO_LOCAL_ACCOUNTS: DemoAccount[] = [
  {
    id: 'demo-auth-coordenador',
    utilizadorId: '11111111-1111-4111-8111-111111111111',
    nome: 'Coordenador de Demonstração',
    email: 'coordenador.demo@example.com',
    password: 'demo1234',
    perfil: 'coordenador',
  },
  {
    id: 'demo-auth-professor',
    utilizadorId: '22222222-2222-4222-8222-222222222222',
    nome: 'Professor de Demonstração A',
    email: 'professor.a.demo@example.com',
    password: 'demo1234',
    perfil: 'professor',
  },
  {
    id: 'demo-auth-admin',
    utilizadorId: '44444444-4444-4444-8444-444444444444',
    nome: 'Administrador de Demonstração',
    email: 'admin.demo@example.com',
    password: 'demo1234',
    perfil: 'administrador',
  },
];

const DEMO_SESSION_KEY = 'caderneta_demo_session_v1';

interface AuthContextData {
  user: UtilizadorAutenticado | null;
  loading: boolean;
  supabaseReady: boolean;
  authMode: 'supabase' | 'demo-local';
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

function isValidPerfil(value: unknown): value is PerfilUtilizador {
  return value === 'coordenador' || value === 'professor' || value === 'administrador';
}

function mapFallbackUser(authUser: User): UtilizadorAutenticado {
  const metadata = authUser.user_metadata ?? {};
  const perfil = isValidPerfil(metadata.perfil) ? metadata.perfil : 'professor';
  return {
    id: authUser.id,
    utilizadorId: null,
    nome:
      typeof metadata.nome === 'string' && metadata.nome.trim()
        ? metadata.nome.trim()
        : authUser.email?.split('@')[0] ?? 'Utilizador',
    email: authUser.email ?? '',
    perfil,
  };
}

/**
 * Consulta a tabela public.utilizador (protegida por RLS) para obter o perfil oficial
 * e o utilizadorId (UUID) ligados à conta Supabase Auth autenticada.
 */
async function resolveSupabaseProfile(authUser: User): Promise<UtilizadorAutenticado> {
  if (!supabase) {
    return mapFallbackUser(authUser);
  }

  const { data, error } = await supabase
    .from('utilizador')
    .select('id, nome, email, perfil')
    .eq('auth_user_id', authUser.id)
    .maybeSingle();

  if (!error && data && isValidPerfil(data.perfil)) {
    return {
      id: authUser.id,
      utilizadorId: String(data.id),
      nome: String(data.nome),
      email: String(data.email),
      perfil: data.perfil,
    };
  }

  return mapFallbackUser(authUser);
}

function readDemoSession(): UtilizadorAutenticado | null {
  try {
    const raw = sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UtilizadorAutenticado;
    if (!parsed || !parsed.email || !isValidPerfil(parsed.perfil)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UtilizadorAutenticado | null>(() =>
    isSupabaseConfigured ? null : readDemoSession(),
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      if (data.session?.user) {
        const resolved = await resolveSupabaseProfile(data.session.user);
        if (active) setUser(resolved);
      } else {
        setUser(null);
      }
      if (active) setLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
        setLoading(false);
        return;
      }

      void resolveSupabaseProfile(session.user).then((resolved) => {
        if (active) {
          setUser(resolved);
          setLoading(false);
        }
      });
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  async function signIn(email: string, password: string): Promise<{ error: string | null }> {
    const normalizedEmail = email.trim().toLowerCase();

    if (!supabase) {
      const match = DEMO_LOCAL_ACCOUNTS.find(
        (account) =>
          account.email.toLowerCase() === normalizedEmail && account.password === password,
      );

      if (!match) {
        return {
          error:
            'Credenciais inválidas para o modo offline. Use uma das contas fictícias indicadas abaixo com a palavra-passe "demo1234".',
        };
      }

      const demoUser: UtilizadorAutenticado = {
        id: match.id,
        utilizadorId: match.utilizadorId,
        nome: match.nome,
        email: match.email,
        perfil: match.perfil,
      };
      sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      return { error: null };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (error || !data.user) {
      return {
        error:
          'E-mail ou palavra-passe incorrectos. Verifique os dados introduzidos e tente novamente.',
      };
    }

    const resolved = await resolveSupabaseProfile(data.user);
    setUser(resolved);
    return { error: null };
  }

  async function signOut(): Promise<void> {
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        supabaseReady: isSupabaseConfigured,
        authMode: isSupabaseConfigured ? 'supabase' : 'demo-local',
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider.');
  }
  return context;
}

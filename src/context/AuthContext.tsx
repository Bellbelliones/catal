import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export type PerfilUtilizador = 'coordenador' | 'professor' | 'administrador';

export interface UtilizadorAutenticado {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilUtilizador;
}

interface AuthContextData {
  user: UtilizadorAutenticado | null;
  loading: boolean;
  supabaseReady: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

function mapSupabaseUser(authUser: User): UtilizadorAutenticado {
  const metadata = authUser.user_metadata ?? {};
  const perfilRaw = metadata.perfil as PerfilUtilizador | undefined;
  return {
    id: authUser.id,
    nome: (metadata.nome as string) || authUser.email || 'Utilizador',
    email: authUser.email || '',
    perfil: perfilRaw ?? 'coordenador',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UtilizadorAutenticado | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(mapSupabaseUser(data.session.user));
      }
      setLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? mapSupabaseUser(session.user) : null);
    });

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  async function signIn(email: string, password: string): Promise<{ error: string | null }> {
    if (!supabase) {
      return {
        error:
          'O Supabase ainda não está configurado. Copie .env.example para .env e preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.',
      };
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: 'Credenciais inválidas. Verifique o e-mail e a palavra-passe.' };
    }
    return { error: null };
  }

  async function signOut(): Promise<void> {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        supabaseReady: isSupabaseConfigured,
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

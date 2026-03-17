import { AuthError, Session } from '@supabase/supabase-js';

import { supabase } from '../lib/supabase';

export interface AuthResult {
  session: Session | null;
  error: AuthError | null;
}

export async function getCurrentSession(): Promise<AuthResult> {
  const { data, error } = await supabase.auth.getSession();
  return { session: data.session, error };
}

export async function signInWithEmail(email: string, password: string): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { session: data.session, error };
}

export async function signUpWithEmail(email: string, password: string): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { session: data.session, error };
}

export async function signOutUser(): Promise<AuthError | null> {
  const { error } = await supabase.auth.signOut();
  return error;
}

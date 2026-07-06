import { supabase } from '../lib/supabase';

export const authService = {
  async signUp(email: string, password: string, fullName: string) {
    if (!supabase) return { user: { email, user_metadata: { full_name: fullName } }, local: true };
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    });
    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    if (!supabase) return { user: { email }, local: true };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signOut() {
    if (!supabase) return { local: true };
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { success: true };
  }
};

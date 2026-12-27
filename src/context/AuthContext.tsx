// [ADI] Codelab 4: status login global. Semua layar bisa memanggil useAuth()
// tanpa membaca SecureStore sendiri.
import { Session, User } from '@supabase/supabase-js';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { fetchRole } from '../services/adminService';
import { UserRole } from '../types/role';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean; // true selama app masih memeriksa sesi tersimpan
  signOut: () => Promise<void>;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => {},
  role: 'traveler',
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 1. Saat app dibuka: minta Supabase membaca sesi dari SecureStore
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => setSession(null))
      .finally(() => setLoading(false));

    // 2. Dengarkan perubahan: SIGNED_IN, SIGNED_OUT, TOKEN_REFRESHED
    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      console.log('Auth Event Fired:', event);
      setSession(newSession);
    });

    // cleanup: berhenti mendengarkan saat provider hilang
    return () => listener.subscription.unsubscribe();
  }, []);

  // Role dibaca dari database setiap kali user berganti. Kalau gagal -> traveler (hak paling kecil).
  const userId = session?.user?.id;
  const [roleData, setRoleData] = useState<{ userId: string; role: UserRole } | null>(null);

  useEffect(() => {
    if (!userId) {
      setRoleData(null);
      return;
    }
    fetchRole(userId)
      .then((role) => setRoleData({ userId, role }))
      .catch(() => setRoleData({ userId, role: 'traveler' }));
  }, [userId]);

  const role: UserRole = roleData && roleData.userId === userId ? roleData.role : 'traveler';

  const signOut = async () => {
    await supabase.auth.signOut(); // hapus sesi cloud + token lokal
  };

  return (
    <AuthContext.Provider value={{ user: session?.user ?? null, session, loading, signOut, role }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook pendek untuk dipakai di layar mana pun
export function useAuth() {
  return useContext(AuthContext);
}

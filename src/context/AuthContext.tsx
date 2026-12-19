import { createContext, useContext, type ReactNode } from 'react';
import { useLocal } from '../lib/store';

export interface Account { id: string; name: string; email: string }
const Ctx = createContext<{ user: Account | null; signIn: (name: string, email: string) => void; signOut: () => void } | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocal<Account | null>('skillswap_user', null);
  const signIn = (name: string, email: string) => setUser({ id: email.toLowerCase(), name, email });
  return <Ctx.Provider value={{ user, signIn, signOut: () => setUser(null) }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be used within AuthProvider');
  return c;
}

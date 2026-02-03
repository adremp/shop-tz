'use client';

import { useEffect, type ReactNode } from 'react';

import type { SessionUser } from '@/lib/types';
import { useAuthStore } from '@/store/authStore';

type AuthProviderProps = {
  initialUser: SessionUser | null;
  children: ReactNode;
};

export default function AuthProvider({ initialUser, children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    setUser(initialUser);
  }, [initialUser, setUser]);

  return <>{children}</>;
}

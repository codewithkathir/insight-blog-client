'use client';

import { useEffect } from 'react';
import { authService } from '@/services/auth.service';
import { useAppDispatch } from '@/store/hooks';
import { setUser, setLoading } from '@/store/slices/auth.slice';
import { getToken, removeToken } from '@/utils/token';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const init = async () => {
      dispatch(setLoading(true));
      const token = getToken();
      if (!token) {
        dispatch(setUser(null));
        dispatch(setLoading(false));
        return;
      }
      try {
        const { data } = await authService.me();
        if (data.success && data.data) {
          dispatch(setUser(data.data));
        } else {
          dispatch(setUser(null));
          removeToken();
        }
      } catch {
        dispatch(setUser(null));
        removeToken();
      } finally {
        dispatch(setLoading(false));
      }
    };
    init();
  }, [dispatch]);

  return <>{children}</>;
}

'use client';

import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUser, logout as logoutAction } from '@/store/slices/auth.slice';
import { setToken, removeToken, getToken } from '@/utils/token';
import { handleApiError } from '@/utils/error-handler';
import { ROUTES } from '@/constants/routes';
import { toast } from 'sonner';

export function useAuth() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAppSelector((s) => s.auth);

  const login = async (email: string, password: string) => {
    try {
      const { data } = await authService.login(email, password);
      if (data.success && data.data) {
        setToken(data.data.token);
        dispatch(setUser(data.data.user));
        toast.success('Welcome back!');
        router.push(ROUTES.DASHBOARD);
        return true;
      }
    } catch (error) {
      handleApiError(error);
    }
    return false;
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const { data } = await authService.register({ name, email, password });
      if (data.success && data.data) {
        setToken(data.data.token);
        dispatch(setUser(data.data.user));
        toast.success('Account created!');
        router.push(ROUTES.DASHBOARD);
        return true;
      }
    } catch (error) {
      handleApiError(error);
    }
    return false;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      /* ignore */
    }
    removeToken();
    dispatch(logoutAction());
    router.push(ROUTES.LOGIN);
  };

  return { user, isAuthenticated, isLoading, login, register, logout };
}

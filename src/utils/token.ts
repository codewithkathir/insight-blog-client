import Cookies from 'js-cookie';
import { TOKEN_KEY } from '@/constants/routes';

export const getToken = (): string | undefined => {
  if (typeof window === 'undefined') return undefined;
  return Cookies.get(TOKEN_KEY);
};

export const setToken = (token: string): void => {
  Cookies.set(TOKEN_KEY, token, { expires: 7, sameSite: 'lax' });
};

export const removeToken = (): void => {
  Cookies.remove(TOKEN_KEY);
};

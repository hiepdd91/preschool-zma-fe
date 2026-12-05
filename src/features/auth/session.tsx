import React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { setApiToken } from '@/lib/api';
import { logout as logoutRequest } from './auth.service';
import type { AuthResult, Role, Session } from './auth.types';

const STORAGE_KEY = 'session';

const load = (): Session | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
};

/** guest: chưa đăng nhập hoặc chưa gắn được số điện thoại; choosing: có cả hai vai trò, chưa chọn. */
export type Mode = 'guest' | 'choosing' | Role;

interface SessionContextValue {
  session: Session | null;
  mode: Mode;
  /** Lưu kết quả đăng nhập; trả về vai trò đang dùng (null nếu cần chọn). */
  applyAuth: (result: AuthResult) => Role | null;
  chooseRole: (role: Role) => void;
  logout: () => Promise<void>;
}

const SessionContext = React.createContext<SessionContextValue | null>(null);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = useQueryClient();
  const [session, setSession] = React.useState<Session | null>(() => {
    const s = load();
    setApiToken(s?.token ?? null);
    return s;
  });

  const save = React.useCallback((next: Session | null) => {
    setApiToken(next?.token ?? null);
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
    setSession(next);
  }, []);

  const applyAuth = React.useCallback(
    (result: AuthResult): Role | null => {
      const activeRole = result.roles.length === 1 ? result.roles[0] : null;
      if (result.needsPhone || result.roles.length === 0) {
        // Giữ token để gọi /auth/phone, nhưng vẫn là khách cho tới khi khớp được số.
        setApiToken(result.token);
        return null;
      }
      save({ token: result.token, roles: result.roles, user: result.user, activeRole });
      return activeRole;
    },
    [save]
  );

  const chooseRole = React.useCallback(
    (role: Role) => {
      if (session?.roles.includes(role)) save({ ...session, activeRole: role });
    },
    [session, save]
  );

  const logout = React.useCallback(async () => {
    await logoutRequest();
    save(null);
    queryClient.clear();
  }, [save, queryClient]);

  const mode: Mode = !session ? 'guest' : (session.activeRole ?? 'choosing');

  return (
    <SessionContext.Provider value={{ session, mode, applyAuth, chooseRole, logout }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = (): SessionContextValue => {
  const ctx = React.useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
};

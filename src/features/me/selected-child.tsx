import React from 'react';
import { useMe } from './me.query';
import type { Child } from './me.types';

const STORAGE_KEY = 'selectedChildId';

interface SelectedChildContextValue {
  childId: number | null;
  setChildId: (id: number) => void;
}

const SelectedChildContext = React.createContext<SelectedChildContextValue>({
  childId: null,
  setChildId: () => {},
});

export const SelectedChildProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [childId, setState] = React.useState<number | null>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return saved > 0 ? saved : null;
  });

  const setChildId = React.useCallback((id: number) => {
    localStorage.setItem(STORAGE_KEY, String(id));
    setState(id);
  }, []);

  return (
    <SelectedChildContext.Provider value={{ childId, setChildId }}>
      {children}
    </SelectedChildContext.Provider>
  );
};

/** Bé đang được chọn; mặc định là bé đầu tiên nếu chưa chọn hoặc bé đã lưu không còn trong danh sách. */
export const useSelectedChild = (): {
  child: Child | undefined;
  children: Child[];
  setChildId: (id: number) => void;
} => {
  const { data } = useMe();
  const { childId, setChildId } = React.useContext(SelectedChildContext);
  const children = data?.children ?? [];
  const child = children.find((c) => c.id === childId) ?? children[0];
  return { child, children, setChildId };
};

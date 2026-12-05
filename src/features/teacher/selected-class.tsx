import React from 'react';
import { useTeacherClasses } from './teacher.query';
import type { TeacherClass } from './teacher.types';

const STORAGE_KEY = 'selectedClassId';

const SelectedClassContext = React.createContext<{
  classId: number | null;
  setClassId: (id: number) => void;
}>({ classId: null, setClassId: () => {} });

export const SelectedClassProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [classId, setState] = React.useState<number | null>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return saved > 0 ? saved : null;
  });
  const setClassId = React.useCallback((id: number) => {
    localStorage.setItem(STORAGE_KEY, String(id));
    setState(id);
  }, []);
  return (
    <SelectedClassContext.Provider value={{ classId, setClassId }}>
      {children}
    </SelectedClassContext.Provider>
  );
};

/** Lớp đang xem của giáo viên; mặc định lớp đầu tiên được phân công. */
export const useSelectedClass = (): {
  cls: TeacherClass | undefined;
  classes: TeacherClass[];
  setClassId: (id: number) => void;
} => {
  const { data: classes = [] } = useTeacherClasses();
  const { classId, setClassId } = React.useContext(SelectedClassContext);
  return { cls: classes.find((c) => c.id === classId) ?? classes[0], classes, setClassId };
};

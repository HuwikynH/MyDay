import React, { createContext, useContext, useMemo } from 'react';
import { useSchedule } from '../hooks/useSchedule';

const ScheduleContext = createContext(null);

export const ScheduleProvider = ({ children }) => {
  const schedule = useSchedule();

  const value = useMemo(() => schedule, [schedule]);

  return <ScheduleContext.Provider value={value}>{children}</ScheduleContext.Provider>;
};

export const useScheduleContext = () => {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error('useScheduleContext must be used inside a ScheduleProvider');
  }

  return context;
};

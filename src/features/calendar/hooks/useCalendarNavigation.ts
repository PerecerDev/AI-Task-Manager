import { useState, useCallback } from 'react';
import { addMonths, subMonths } from 'date-fns';

export function useCalendarNavigation(initialDate = new Date()) {
  const [currentDate, setCurrentDate] = useState(initialDate);

  const goToPreviousMonth = useCallback(() => {
    setCurrentDate((d) => subMonths(d, 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentDate((d) => addMonths(d, 1));
  }, []);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  return {
    currentDate,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
  };
}

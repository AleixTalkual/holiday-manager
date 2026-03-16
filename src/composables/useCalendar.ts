import { computed } from 'vue';
import type { DayCell, MonthData, MonthName } from '@/types/calendar';
import { MONTHS, WEEKDAYS } from '@/types/calendar';

export function useCalendar(year: number) {
  const getMonthData = (monthIndex: number): MonthData => {
    const monthName = MONTHS[monthIndex] as MonthName;
    const days = generateDaysForMonth(year, monthIndex, monthName);

    return {
      name: monthName,
      monthIndex,
      year,
      days,
    };
  };

  const generateDaysForMonth = (
    year: number,
    monthIndex: number,
    _monthName: MonthName,
  ): DayCell[] => {
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
    const emptyCells = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const days: DayCell[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < emptyCells; i++) {
      days.push({
        day: 0,
        type: 'normal',
        date: new Date(year, monthIndex, 1 - emptyCells + i),
      });
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, monthIndex, day);
      const dayOfWeek = date.getDay();

      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      days.push({
        day,
        type: isWeekend ? 'weekend' : 'normal',
        date,
      });
    }

    return days;
  };

  const getEmptyCellsAtStart = (monthIndex: number): number => {
    const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
    return firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  };

  const getDaysInMonth = (monthIndex: number): number => {
    return new Date(year, monthIndex + 1, 0).getDate();
  };

  const allMonths = computed(() => {
    return MONTHS.map((_, index) => getMonthData(index));
  });

  return {
    getMonthData,
    getEmptyCellsAtStart,
    getDaysInMonth,
    allMonths,
    WEEKDAYS,
  };
}

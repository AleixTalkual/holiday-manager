import { ref, computed } from 'vue';
import { useLocalStorage } from './useLocalStorage';
import type { Holidays, MonthName } from '@/types/calendar';
import { DEFAULT_HOLIDAYS } from '@/types/calendar';

const HOLIDAYS_KEY = 'holidays';
const BIRTHDAY_KEY = 'birthday';

export function useHolidays() {
  const { data: customHolidays } = useLocalStorage<Holidays>(
    HOLIDAYS_KEY,
    DEFAULT_HOLIDAYS
  );

  const { data: birthday } = useLocalStorage<string | null>(
    BIRTHDAY_KEY,
    null
  );

  const holidays = computed(() => customHolidays.value);

  const isHoliday = (month: MonthName, day: number): boolean => {
    const monthHolidays = customHolidays.value[month];
    return monthHolidays?.includes(day) ?? false;
  };

  const isBirthday = (month: MonthName, day: number): boolean => {
    if (!birthday.value) return false;

    const birthdayDate = new Date(birthday.value);
    const birthdayMonth = getMonthName(birthdayDate.getMonth());
    const birthdayDay = birthdayDate.getDate();

    return month === birthdayMonth && day === birthdayDay;
  };

  const addBirthday = (birthdayDate: string): void => {
    const date = new Date(birthdayDate);
    const monthName = getMonthName(date.getMonth());
    const day = date.getDate();

    if (!customHolidays.value[monthName]) {
      customHolidays.value[monthName] = [];
    }

    if (!customHolidays.value[monthName].includes(day)) {
      customHolidays.value[monthName].push(day);
      customHolidays.value[monthName] = [...customHolidays.value[monthName]].sort((a, b) => a - b);
    }

    birthday.value = birthdayDate;
  };

  const removeBirthday = (): void => {
    birthday.value = null;
    customHolidays.value = { ...DEFAULT_HOLIDAYS };
  };

  const getBlockedDays = (month: MonthName): number[] => {
    return customHolidays.value[month] ?? [];
  };

  return {
    holidays,
    birthday,
    isHoliday,
    isBirthday,
    addBirthday,
    removeBirthday,
    getBlockedDays
  };
}

function getMonthName(monthIndex: number): MonthName {
  const months: MonthName[] = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  return months[monthIndex] as MonthName;
}

import { computed, ref } from 'vue';
import type { Holidays, MonthName } from '@/types/calendar';
import { DEFAULT_HOLIDAYS } from '@/types/calendar';

const HOLIDAYS_KEY = 'holidays';
const BIRTHDAY_KEY = 'birthday';

// Singleton state
const loadHolidaysFromStorage = (): Holidays => {
  const stored = localStorage.getItem(HOLIDAYS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { ...DEFAULT_HOLIDAYS };
    }
  }
  return { ...DEFAULT_HOLIDAYS };
};

const customHolidays = ref<Holidays>(loadHolidaysFromStorage());

const loadBirthdayFromStorage = (): string | null => {
  return localStorage.getItem(BIRTHDAY_KEY);
};

const birthday = ref<string | null>(loadBirthdayFromStorage());

// Save holidays to storage
const saveHolidays = () => {
  localStorage.setItem(HOLIDAYS_KEY, JSON.stringify(customHolidays.value));
};

// Save birthday to storage
const saveBirthday = () => {
  if (birthday.value) {
    localStorage.setItem(BIRTHDAY_KEY, birthday.value);
  } else {
    localStorage.removeItem(BIRTHDAY_KEY);
  }
};

export function useHolidays() {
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
      customHolidays.value[monthName] = [
        ...customHolidays.value[monthName],
      ].sort((a, b) => a - b);
    }

    birthday.value = birthdayDate;
    saveHolidays();
    saveBirthday();
  };

  const removeBirthday = (): void => {
    birthday.value = null;
    customHolidays.value = { ...DEFAULT_HOLIDAYS };
    saveHolidays();
    saveBirthday();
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
    getBlockedDays,
  };
}

function getMonthName(monthIndex: number): MonthName {
  const months: MonthName[] = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ];
  return months[monthIndex] as MonthName;
}

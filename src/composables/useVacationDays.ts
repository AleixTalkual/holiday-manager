import { computed, type Ref, ref, watch } from 'vue';
import type { MonthName, VacationDays } from '@/types/calendar';
import { DEFAULT_VACATION_DAYS, MAX_VACATION_DAYS } from '@/types/calendar';

const STORAGE_KEY = 'vacationDays';

const createEmptyVacationDays = (): VacationDays => {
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
  return months.reduce((acc, month) => {
    acc[month] = [];
    return acc;
  }, {} as VacationDays);
};

const loadFromStorage = (): VacationDays => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { ...DEFAULT_VACATION_DAYS };
    }
  }
  return { ...DEFAULT_VACATION_DAYS };
};

// Singleton state
const vacationDays: Ref<VacationDays> = ref(loadFromStorage());

// Watch and save to localStorage
watch(
  vacationDays,
  (newValue) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue));
  },
  { deep: true },
);

export function useVacationDays() {
  const totalSelectedDays = computed(() => {
    return Object.values(vacationDays.value).reduce(
      (total, days) => total + days.length,
      0,
    );
  });

  const remainingDays = computed(() => {
    return MAX_VACATION_DAYS - totalSelectedDays.value;
  });

  const canAddMoreDays = computed(() => {
    return totalSelectedDays.value < MAX_VACATION_DAYS;
  });

  const hasExceeded = computed(() => {
    return totalSelectedDays.value > MAX_VACATION_DAYS;
  });

  const isSelected = (month: MonthName, day: number): boolean => {
    return vacationDays.value[month]?.includes(day) ?? false;
  };

  const toggleDay = (month: MonthName, day: number): boolean => {
    const monthDays = vacationDays.value[month];
    if (!monthDays) return false;

    const index = monthDays.indexOf(day);

    if (index === -1) {
      if (canAddMoreDays.value) {
        const updatedDays = [...monthDays, day].sort((a, b) => a - b);
        vacationDays.value[month] = updatedDays;
        return true;
      }
      return false;
    }
    vacationDays.value[month] = monthDays.filter((d) => d !== day);
    return true;
  };

  const getSelectedDaysByMonth = (month: MonthName): number[] => {
    return vacationDays.value[month] ?? [];
  };

  const getSelectedDaysList = computed(() => {
    return Object.entries(vacationDays.value)
      .filter(([, days]) => days.length > 0)
      .map(([month, days]) => ({
        month: month as MonthName,
        days: [...days].sort((a, b) => a - b),
      }));
  });

  const reset = () => {
    vacationDays.value = createEmptyVacationDays();
  };

  const clear = () => {
    vacationDays.value = createEmptyVacationDays();
  };

  return {
    vacationDays,
    totalSelectedDays,
    remainingDays,
    canAddMoreDays,
    hasExceeded,
    isSelected,
    toggleDay,
    getSelectedDaysByMonth,
    getSelectedDaysList,
    reset,
    clear,
  };
}

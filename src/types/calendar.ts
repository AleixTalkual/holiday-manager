export type MonthName =
  | 'Enero'
  | 'Febrero'
  | 'Marzo'
  | 'Abril'
  | 'Mayo'
  | 'Junio'
  | 'Julio'
  | 'Agosto'
  | 'Septiembre'
  | 'Octubre'
  | 'Noviembre'
  | 'Diciembre';

export type DayType =
  | 'normal'
  | 'vacation'
  | 'holiday'
  | 'weekend'
  | 'birthday'
  | 'other-month';

export interface DayCell {
  day: number;
  type: DayType;
  date: Date;
}

export interface MonthData {
  name: MonthName;
  monthIndex: number;
  year: number;
  days: DayCell[];
}

export interface VacationDays {
  [key: string]: number[];
}

export interface Holidays {
  [key: string]: number[];
}

export interface CalendarProps {
  year: number;
}

export const MONTHS: MonthName[] = [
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

export const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'] as const;

export const MAX_VACATION_DAYS = 22;

export const DEFAULT_HOLIDAYS: Holidays = {
  Enero: [1, 6],
  Marzo: [27],
  Abril: [3, 6],
  Mayo: [1],
  Junio: [24],
  Agosto: [15],
  Septiembre: [10, 11],
  Octubre: [12],
  Diciembre: [8, 25, 26],
};

export const DEFAULT_VACATION_DAYS: VacationDays = {
  Marzo: [6],
  Abril: [2, 7, 8, 9, 10],
  Agosto: [3, 4, 5, 6, 7, 10, 11, 12, 13, 14],
  Diciembre: [7, 9, 10, 11, 14, 15],
};

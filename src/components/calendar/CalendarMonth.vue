<script setup lang="ts">
import { computed, ref } from 'vue';
import { useHolidays, useVacationDays } from '@/composables';
import type { DayType, MonthName } from '@/types/calendar';
import { MONTHS, WEEKDAYS } from '@/types/calendar';
import CalendarDay from './CalendarDay.vue';

interface Props {
  monthName: MonthName;
  monthIndex: number;
  year: number;
}

const props = defineProps<Props>();

const { isSelected, toggleDay, canAddMoreDays } = useVacationDays();
const { isHoliday, isBirthday } = useHolidays();

const today = ref(new Date());
const todayYear = today.value.getFullYear();
const todayMonth = today.value.getMonth();
const todayDay = today.value.getDate();

const days = computed(() => {
  const daysInMonth = new Date(props.year, props.monthIndex + 1, 0).getDate();
  const firstDayOfMonth = new Date(props.year, props.monthIndex, 1).getDay();
  const emptyCells = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const result: Array<{
    day: number;
    type: DayType;
    dayOfWeek: number;
    isSelected: boolean;
    isBlocked: boolean;
    monthName: MonthName;
    isToday: boolean;
  }> = [];

  // Days from previous month
  if (emptyCells > 0) {
    const prevMonthIndex = props.monthIndex === 0 ? 11 : props.monthIndex - 1;
    const prevMonthYear = props.monthIndex === 0 ? props.year - 1 : props.year;
    const daysInPrevMonth = new Date(
      prevMonthYear,
      prevMonthIndex + 1,
      0,
    ).getDate();
    const prevMonthName = MONTHS[prevMonthIndex] as MonthName;

    for (let i = 0; i < emptyCells; i++) {
      const day = daysInPrevMonth - emptyCells + 1 + i;
      result.push({
        day,
        type: 'other-month',
        dayOfWeek: -1,
        isSelected: false,
        isBlocked: true,
        monthName: prevMonthName,
        isToday: false,
      });
    }
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(props.year, props.monthIndex, day);
    const dayOfWeek = date.getDay();

    let type: DayType = 'normal';
    let isBlocked = false;

    if (isBirthday(props.monthName, day)) {
      type = 'birthday';
      isBlocked = true;
    } else if (isHoliday(props.monthName, day)) {
      type = 'holiday';
      isBlocked = true;
    } else if (dayOfWeek === 0 || dayOfWeek === 6) {
      type = 'weekend';
      isBlocked = true;
    }

    const isTodayDay =
      props.year === todayYear &&
      props.monthIndex === todayMonth &&
      day === todayDay;

    result.push({
      day,
      type,
      dayOfWeek,
      isSelected: isSelected(props.monthName, day),
      isBlocked,
      monthName: props.monthName,
      isToday: isTodayDay,
    });
  }

  return result;
});

const handleDayClick = (dayData: { day: number; monthName: MonthName }) => {
  if (canAddMoreDays.value || isSelected(dayData.monthName, dayData.day)) {
    toggleDay(dayData.monthName, dayData.day);
  }
};
</script>

<template>
  <div class="calendar">
    <div class="month-header">
      {{ monthName }} {{ year }}
    </div>

    <div
      v-for="weekday in WEEKDAYS"
      :key="weekday"
      class="weekday"
    >
      {{ weekday }}
    </div>

    <CalendarDay
      v-for="(dayData, index) in days"
      :key="index"
      :day="dayData.day"
      :type="dayData.type"
      :month-name="dayData.monthName"
      :day-of-week="dayData.dayOfWeek"
      :is-selected="dayData.isSelected"
      :is-blocked="dayData.isBlocked"
      :is-today="dayData.isToday"
      @click="handleDayClick(dayData)"
    />
  </div>
</template>

<style scoped>
.calendar {
  display: grid;
  grid-template-columns: repeat(7, 40px);
  gap: 8px;
  padding: 15px;
  background-color: #1e1e1e;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.month-header {
  grid-column: span 7;
  text-align: center;
  font-size: 1.2em;
  margin-bottom: 10px;
  background-color: #1e1e1e;
  padding: 10px;
  border-radius: 8px 8px 0 0;
  color: #e0e0e0;
}

.weekday {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  font-weight: bold;
  text-align: center;
  background-color: #333;
  border-radius: 6px;
  color: #bb86fc;
  font-size: 0.85em;
}
</style>

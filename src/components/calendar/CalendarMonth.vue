<script setup lang="ts">
import { computed } from 'vue';
import CalendarDay from './CalendarDay.vue';
import type { MonthName, DayType } from '@/types/calendar';
import { WEEKDAYS } from '@/types/calendar';
import { useVacationDays, useHolidays } from '@/composables';

interface Props {
  monthName: MonthName;
  monthIndex: number;
  year: number;
}

const props = defineProps<Props>();

const { isSelected, toggleDay, canAddMoreDays } = useVacationDays();
const { isHoliday, isBirthday } = useHolidays();

const days = computed(() => {
  const daysInMonth = new Date(props.year, props.monthIndex + 1, 0).getDate();
  const firstDayOfMonth = new Date(props.year, props.monthIndex, 1).getDay();
  const emptyCells = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const result: Array<{
    day: number;
    type: DayType;
    isSelected: boolean;
    isBlocked: boolean;
  }> = [];

  // Empty cells
  for (let i = 0; i < emptyCells; i++) {
    result.push({
      day: 0,
      type: 'normal',
      isSelected: false,
      isBlocked: false
    });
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

    result.push({
      day,
      type,
      isSelected: isSelected(props.monthName, day),
      isBlocked
    });
  }

  return result;
});

const handleDayClick = (day: number) => {
  if (canAddMoreDays.value || isSelected(props.monthName, day)) {
    toggleDay(props.monthName, day);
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
      :is-selected="dayData.isSelected"
      :is-blocked="dayData.isBlocked"
      @click="handleDayClick"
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
  font-weight: bold;
  text-align: center;
  background-color: #333;
  border-radius: 6px;
  padding: 8px;
  color: #bb86fc;
}
</style>

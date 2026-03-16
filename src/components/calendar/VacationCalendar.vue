<script setup lang="ts">
import { computed, watch } from 'vue';
import { useCalendar } from '@/composables';
import { MAX_VACATION_DAYS } from '@/types/calendar';
import CalendarMonth from './CalendarMonth.vue';

interface Props {
  year?: number;
}

const props = withDefaults(defineProps<Props>(), {
  year: 2025,
});

const { allMonths, getEmptyCellsAtStart, getDaysInMonth } = useCalendar(
  props.year,
);

const months = computed(() => allMonths.value);
</script>

<template>
  <div class="calendar-container">
    <CalendarMonth
      v-for="monthData in months"
      :key="monthData.monthIndex"
      :month-name="monthData.name"
      :month-index="monthData.monthIndex"
      :year="monthData.year"
    />
  </div>
</template>

<style scoped>
.calendar-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
}
</style>

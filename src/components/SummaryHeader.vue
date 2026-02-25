<script setup lang="ts">
import { computed } from 'vue';
import { useVacationDays } from '@/composables';
import { MAX_VACATION_DAYS } from '@/types/calendar';

const {
  totalSelectedDays,
  remainingDays,
  getSelectedDaysList,
  hasExceeded
} = useVacationDays();

const remainingDaysClass = computed(() => {
  return hasExceeded.value ? 'exceeded-days' : 'remaining-days';
});
</script>

<template>
  <div class="summary-header">
    <p>Total de días seleccionados: <span id="total-days">{{ totalSelectedDays }}</span></p>
    <p>
      Días restantes disponibles:
      <span :id="remainingDaysClass" :class="remainingDaysClass">
        {{ Math.abs(remainingDays) }}
      </span>
    </p>
    <ul id="selected-days-list">
      <li v-for="item in getSelectedDaysList" :key="item.month">
        <span>{{ item.month }}:</span> {{ item.days.join(', ') }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.summary-header {
  position: sticky;
  top: 0;
  width: 100%;
  background-color: #1e1e1e;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.summary-header p {
  margin: 5px 0;
  font-size: 0.9em;
  color: #e0e0e0;
}

.summary-header ul {
  list-style: none;
  padding: 0;
  margin: 10px 0;
}

.summary-header li {
  margin: 5px 0;
  color: #bb86fc;
}

.summary-header span {
  color: #d9ef52;
  font-weight: bold;
}

.remaining-days {
  color: #03dac6;
  font-weight: bold;
}

.exceeded-days {
  color: #cf6679;
  font-weight: bold;
}
</style>

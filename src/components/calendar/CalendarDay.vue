<script setup lang="ts">
import { computed } from 'vue';
import type { DayType, MonthName } from '@/types/calendar';

interface Props {
  day: number;
  type: DayType;
  monthName: MonthName;
  dayOfWeek?: number;
  isSelected?: boolean;
  isBlocked?: boolean;
  isToday?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  dayOfWeek: -1,
  isSelected: false,
  isBlocked: false,
  isToday: false,
});

const emit = defineEmits<{
  click: [payload: { day: number; monthName: MonthName }];
}>();

const dayClasses = computed(() => {
  const classes: string[] = ['day'];

  if (props.isToday) {
    classes.push('today');
  }

  if (props.type === 'other-month') {
    classes.push('other-month');
  } else if (props.isSelected) {
    classes.push('vacation');
  } else if (props.type === 'birthday') {
    classes.push('birthday');
  } else if (props.type === 'holiday') {
    classes.push('holiday');
  } else if (props.type === 'weekend') {
    if (props.dayOfWeek === 0) {
      classes.push('sunday');
    } else if (props.dayOfWeek === 6) {
      classes.push('saturday');
    } else {
      classes.push('weekend');
    }
  }

  return classes;
});

const title = computed(() => {
  if (props.type === 'holiday') return 'Día festivo bloqueado';
  if (props.type === 'birthday') return 'Cumpleaños bloqueado';
  if (props.type === 'weekend') {
    if (props.dayOfWeek === 0) return 'Domingo bloqueado';
    if (props.dayOfWeek === 6) return 'Sábado bloqueado';
    return 'Fin de semana bloqueado';
  }
  if (props.type === 'other-month') return 'Día de otro mes';
  if (props.isSelected) return 'Clic para quitar';

  return 'Clic para añadir';
});

const handleClick = () => {
  if (!props.isBlocked && props.type !== 'other-month') {
    emit('click', { day: props.day, monthName: props.monthName });
  }
};
</script>

<template>
  <div
    :class="dayClasses"
    :title="title"
    @click="handleClick"
  >
    {{ day }}
  </div>
</template>

<style scoped>
.day {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #333;
  border-radius: 6px;
  background-color: #2c2c2c;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  color: #e0e0e0;
  font-size: 0.9em;
}

.day:hover:not(.other-month):not(.holiday):not(.weekend) {
  background-color: #3a3a3a;
  transform: scale(1.1);
}

.day.today {
  border: 2px solid #00bcd4;
  box-shadow: 0 0 8px rgba(0, 188, 212, 0.5);
}

.day.other-month {
  background-color: #1a1a1a;
  color: #666;
  cursor: default;
}

.day.vacation {
  background-color: #d9ef52;
  color: #121212;
  font-weight: bold;
}

.day.holiday {
  background-color: #3d1f1f;
  border: 1px solid #cf6679;
  color: #ff6f61;
  font-weight: bold;
  cursor: not-allowed;
}

.day.birthday {
  background-color: #3d1f33;
  border: 1px solid #bb86fc;
  color: #bb86fc;
  font-weight: bold;
  cursor: not-allowed;
}

.day.weekend {
  background-color: #2a2a2a;
  border: 1px solid #555;
  color: #888;
  font-weight: bold;
  cursor: not-allowed;
}

.day.saturday {
  background-color: #151515;
  border: 1px solid #444;
  color: #aaa;
  font-weight: bold;
  cursor: not-allowed;
}

.day.sunday {
  background-color: #151515;
  border: 1px solid #444;
  color: #aaa;
  font-weight: bold;
  cursor: not-allowed;
}
</style>

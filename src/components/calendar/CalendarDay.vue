<script setup lang="ts">
import { computed } from 'vue';
import type { DayType } from '@/types/calendar';

interface Props {
  day: number;
  type: DayType;
  isSelected?: boolean;
  isBlocked?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false,
  isBlocked: false
});

const emit = defineEmits<{
  click: [day: number];
}>();

const dayClasses = computed(() => {
  const classes: string[] = ['day'];

  if (props.day === 0) {
    classes.push('empty');
    return classes;
  }

  if (props.isSelected) {
    classes.push('vacation');
  } else if (props.type === 'holiday' || props.type === 'birthday') {
    classes.push('holiday');
  } else if (props.type === 'weekend') {
    classes.push('weekend');
  }

  return classes;
});

const title = computed(() => {
  if (props.day === 0) return '';

  if (props.type === 'holiday') return 'Día festivo bloqueado';
  if (props.type === 'birthday') return 'Cumpleaños bloqueado';
  if (props.type === 'weekend') return 'Fin de semana bloqueado';
  if (props.isSelected) return 'Clic para quitar';

  return 'Clic para añadir';
});

const handleClick = () => {
  if (props.day !== 0 && !props.isBlocked) {
    emit('click', props.day);
  }
};
</script>

<template>
  <div
    v-if="day !== 0"
    :class="dayClasses"
    :title="title"
    @click="handleClick"
  >
    {{ day }}
  </div>
  <div v-else class="empty"></div>
</template>

<style scoped>
.day {
  padding: 10px;
  text-align: center;
  border: 1px solid #333;
  border-radius: 6px;
  background-color: #2c2c2c;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  color: #e0e0e0;
}

.day:hover:not(.empty):not(.holiday):not(.weekend) {
  background-color: #3a3a3a;
  transform: scale(1.1);
}

.day.vacation {
  background-color: #d9ef52;
  color: #121212;
  font-weight: bold;
}

.day.holiday {
  background-color: #616161;
  color: #ff6f61;
  font-weight: bold;
  cursor: not-allowed;
}

.day.weekend {
  background-color: #424242;
  color: #ff6f61;
  font-weight: bold;
  cursor: not-allowed;
}

.day.empty {
  visibility: hidden;
}
</style>

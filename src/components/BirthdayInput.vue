<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useHolidays, useVacationDays } from '@/composables';

const { birthday, addBirthday, removeBirthday } = useHolidays();
const { daysUntilNextVacation } = useVacationDays();

const birthdayValue = ref<string>('');

onMounted(() => {
  if (birthday.value) {
    birthdayValue.value = birthday.value;
  }
});

watch(birthdayValue, (newValue) => {
  if (newValue) {
    addBirthday(newValue);
  } else {
    removeBirthday();
  }
});

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  birthdayValue.value = target.value;
};
</script>

<template>
  <div class="birthday-input-container">
    <label for="birthday-input" class="birthday-label">
      🎉 Tu cumpleaños:
    </label>
    <input
      id="birthday-input"
      type="date"
      :value="birthdayValue"
      @change="handleChange"
    />
    <div v-if="daysUntilNextVacation !== null" class="vacation-countdown">
      <span v-if="daysUntilNextVacation === 0">¡Hoy es día de vacaciones! 🎉</span>
      <span v-else-if="daysUntilNextVacation === 1">Mañana es día de vacaciones 🌴</span>
      <span v-else>Faltan {{ daysUntilNextVacation }} días para las próximas vacaciones 🌴</span>
    </div>
  </div>
</template>

<style scoped>
.birthday-input-container {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.birthday-label {
  font-size: 0.9em;
  color: #e0e0e0;
}

.birthday-input-container input {
  padding: 8px 12px;
  border: 1px solid #444;
  border-radius: 6px;
  background-color: #2c2c2c;
  color: #e0e0e0;
  font-size: 0.9em;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.birthday-input-container input:hover {
  border-color: #666;
  background-color: #333;
}

.birthday-input-container input:focus {
  outline: none;
  border-color: #bb86fc;
}

.birthday-input-container input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(1);
  opacity: 0.6;
}

.birthday-input-container input::-webkit-calendar-picker-indicator:hover {
  opacity: 1;
}

.vacation-countdown {
  margin-top: 8px;
  font-size: 0.85em;
  color: #d9ef52;
}
</style>

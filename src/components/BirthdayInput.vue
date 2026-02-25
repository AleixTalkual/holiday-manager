<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useHolidays } from '@/composables';

const { birthday, addBirthday, removeBirthday } = useHolidays();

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
  </div>
</template>

<style scoped>
.birthday-input-container {
  margin-bottom: 20px;
}

.birthday-label {
  font-size: 0.9em;
  margin-right: 10px;
  color: #e0e0e0;
}

.birthday-input-container input {
  padding: 8px;
  border: 1px solid #333;
  border-radius: 6px;
  background-color: #2c2c2c;
  color: #e0e0e0;
  font-size: 0.9em;
  cursor: pointer;
}

.birthday-input-container input:focus {
  outline: none;
  border-color: #bb86fc;
}
</style>

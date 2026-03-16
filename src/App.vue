<script setup lang="ts">
import BirthdayInput from '@/components/BirthdayInput.vue';
import VacationCalendar from '@/components/calendar/VacationCalendar.vue';
import SummaryHeader from '@/components/SummaryHeader.vue';

const currentYear = new Date().getFullYear();
</script>

<template>
  <body>
    <SummaryHeader />

    <div class="content">
      <h2>📅 Calendario de Vacaciones {{ currentYear }} 🏖️</h2>
      <BirthdayInput />
      <VacationCalendar :year="currentYear" />
    </div>
  </body>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #121212;
  color: #e0e0e0;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 100px;
  min-height: 100vh;
}

.content {
  margin-top: 20px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

h2 {
  text-align: center;
  margin-top: 15px;
  margin-bottom: 10px;
  font-size: 2em;
}
</style>

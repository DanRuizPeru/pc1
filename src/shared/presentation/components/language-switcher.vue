<script setup>
import { useI18n } from "vue-i18n";
const { locale, availableLocales } = useI18n();
</script>
<template>
  <!-- SelectButton actúa como switch de idioma (EN/ES) -->
  <pv-select-button v-model="locale" :options="availableLocales">
    <template #option="slotProps">
      <span>{{ slotProps.option.toUpperCase() }}</span>
    </template>
  </pv-select-button>
</template>

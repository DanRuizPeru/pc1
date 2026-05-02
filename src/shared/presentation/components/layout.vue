<script setup>
import PresidentCard from "../../../presidents/presentation/views/president-card.vue";
import LanguageSwitcher from "./language-switcher.vue";
import FooterContent from "./footer-content.vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();


</script>

<template>

  <pv-toolbar class="bg-primary">
    <template #start>
      <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png"
          alt="Wikipedia Logo"
          style="width: 40px"

      />
      <h3> Wikipedia</h3>
    </template>
    <template #end>
      <language-switcher/>
    </template>
  </pv-toolbar>

<PresidentCard></PresidentCard>


    <div>
      <p>{{t('footer.cpyrght')}}</p>
      <p>{{t('footer.author')}}</p>
    </div>

</template>

<style scoped>

</style>
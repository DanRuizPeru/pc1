<script setup>
import {onMounted, toRefs} from "vue";
import { useI18n } from "vue-i18n";

import usePublishingStore from "../../appication/publishing.store.js";

const store = usePublishingStore();
const {presidents, presidentsLoaded} = toRefs(store);
const {fetchPresident} = store;
const { t } = useI18n();

onMounted(async () => {
  console.log("Mounted");
  await fetchPresident();
  console.log("Después de fetch:", presidents.value);
});
</script>

<template>
  <div>
    <h1>{{ t('presidents.tittle') }}</h1>

    <div v-if="presidents.length > 0" class="grid">
      <div
          v-for="president in presidents"
          :key="president.id"
          class="col-12 md:col-4"
      >
        <pv-card>

          <!-- HEADER (imagen) -->
          <template #header>
            <img
                :src="president.photo || 'https://via.placeholder.com/300'"
                alt="photo"
                class="w-full"
                style="height: 200px; object-fit: cover"
            />
          </template>

          <!-- TITLE -->
          <template #title>
            {{ t('presidents.name') }}:  {{ president.name }}
          </template>

          <!-- SUBTITLE -->
          <template #subtitle>
            <strong>{{ t('presidents.years') }}</strong>: {{ president.yearsInOffice }}
          </template>

          <!-- CONTENT -->
          <template #content>
            <p><strong>{{ t('presidents.ordinal') }}</strong> {{ president.ordinal }}</p>

            <p><strong>{{ t('presidents.vp') }}:</strong></p>
            <ul v-if="president.vicePresidents.length">
              <li
                  v-for="(vp, index) in president.vicePresidents"
                  :key="index"
              >
                {{ vp }}
              </li>
            </ul>
            <p v-else>No hay vicepresidentes</p>
          </template>

          <!-- FOOTER -->

        </pv-card>
      </div>
    </div>

    <p v-else>Cargando...</p>

    <p>Total: {{ presidents.length }}</p>
  </div>
</template>
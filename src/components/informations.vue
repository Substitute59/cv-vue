<template>
  <v-sheet class="text-white pa-8" color="primary">
    <v-container>
      <v-row align="center">
        <v-col class="text-center" cols="12" md="3">
          <v-avatar class="elevation-4" size="200">
            <v-img :alt="$t('informations.photoAlt')" src="../assets/profile.jpg" />
          </v-avatar>
        </v-col>
        <v-col cols="12" md="9">
          <v-row>
            <v-col cols="12" md="10" order="2" order-md="1">
              <h1 class="text-h3 mb-2">Jonathan DEBAERE</h1>
            </v-col>
            <v-col cols="12" md="2" order="1" order-md="2">
              <div class="locale-changer">
                <v-select
                  v-model="$i18n.locale"
                  density="compact"
                  hide-details
                  item-title="name"
                  item-value="code"
                  :items="localeItems"
                  prepend-icon="mdi-translate"
                  variant="outlined"
                />
              </div>
            </v-col>
          </v-row>
          <h2 class="text-h5 mb-4 font-weight-light">{{ $t('informations.jobTitle') }}</h2>
          <v-row class="mt-4">
            <v-col class="py-1" cols="12">
              <v-icon class="mr-2">mdi-email</v-icon>
              jonathan.debaere@gmail.com
            </v-col>
            <v-col class="py-1" cols="12">
              <v-icon class="mr-2">mdi-phone</v-icon>
              +33 6 52 08 54 59
            </v-col>
            <v-col class="py-1" cols="12">
              <v-icon class="mr-2">mdi-map-marker</v-icon>
              Béthencourt (59540), France
            </v-col>
            <v-col cols="12" md="4">
              <v-icon class="mr-2">mdi-linkedin</v-icon>
              jonathan.debaere
            </v-col>
            <v-col cols="12" md="4">
              <v-icon class="mr-2">mdi-github</v-icon>
              substitute59
            </v-col>
            <v-col cols="12" md="4">
              <v-icon class="mr-2">mdi-salesforce</v-icon>
              trailblazer/jdebaere
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'

  const { availableLocales } = useI18n()

  const names: {
    [key: string]: string
    fr: string
    en: string
  } = {
    fr: 'Français',
    en: 'English',
  }
  const localeItems = availableLocales.map(code => ({
    code,
    name: names[code] || code.toUpperCase(),
  }))
</script>

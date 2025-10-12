<template>
  <v-card class="mb-6" elevation="2">
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-translate</v-icon>
      {{ $t('languages.title') }}
    </v-card-title>
    <v-card-text class="pa-6">
      <v-chip
        v-for="lang in languages"
        :key="lang.name"
        class="ma-1"
        color="primary"
        variant="outlined"
      >
        {{ lang.name }} - {{ lang.level[$i18n.locale] }}
      </v-chip>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import languagesData from '../datas/languages.json'

  interface Language {
    name: string
    level: {
      [key: string]: string
      fr: string
      en: string
    }
  }

  const languages: Language[] = languagesData.languages
</script>

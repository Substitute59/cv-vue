<template>
  <v-card class="mb-6" elevation="2">
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-school</v-icon>
      {{ $t('education.title') }}
    </v-card-title>
    <v-card-text class="pa-6">
      <div v-for="(edu, i) in education" :key="i" class="mb-4">
        <h3 class="text-h6">{{ edu.title[$i18n.locale] }}</h3>
        <h4 class="text-subtitle-1 text-grey-darken-1">{{ edu.subtitle[$i18n.locale] }}</h4>
        <p class="text-caption text-grey" v-html="formatText(edu.description[$i18n.locale] || '')" />
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import educationData from '../datas/education.json'

  interface EducationEntry {
    title: {
      [key: string]: string
      en: string
      fr: string
    }
    subtitle: {
      [key: string]: string
      en: string
      fr: string
    }
    description: {
      [key: string]: string
      en: string
      fr: string
    }
  }

  const education: EducationEntry[] = educationData.entries

  function formatText (text: string) {
    return text.replace(/\n/g, '<br>')
  }
</script>

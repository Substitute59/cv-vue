<template>
  <v-card elevation="2">
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-heart</v-icon>
      {{ $t('hobbies.title') }}
    </v-card-title>
    <v-card-text class="pa-6">
      <v-chip
        v-for="hobby in hobbies"
        :key="hobby.name[$i18n.locale]"
        class="ma-1"
        color="secondary"
      >
        <v-tooltip :text="formatHobby(hobby.name[$i18n.locale] || '')[1]">
          <template #activator="{ props }">
            <v-icon class="mr-2">{{ hobby.icon }}</v-icon>
            <span v-html="formatHobby(hobby.name[$i18n.locale] || '')[0]" />
            <v-icon v-if="formatHobby(hobby.name[$i18n.locale] || '')[1]" v-bind="props" class="ml-2">mdi-information-outline</v-icon>
          </template>
        </v-tooltip>
      </v-chip>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import hobbiesData from '../datas/hobbies.json'

  interface Hobby {
    icon: string
    name: {
      [key: string]: string
      en: string
      fr: string
    }
  }

  const hobbies: Hobby[] = hobbiesData.hobbies

  function formatHobby (text: string) {
    return text.split('\n')
  }
</script>

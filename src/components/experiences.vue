<template>
  <v-card class="mb-6" elevation="2">
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-briefcase</v-icon>
      Expérience Professionnelle
    </v-card-title>
    <v-card-text class="pa-6">
      <v-timeline align="start" density="compact" side="end">
        <v-timeline-item
          v-for="(exp, i) in experiences"
          :key="i"
          class="mt-n2"
          dot-color="primary"
          size="small"
          width="100%"
        >
          <v-expansion-panels>
            <v-expansion-panel>
              <v-expansion-panel-title>
                <div class="flex-column">
                  <h3 class="text-h6 mb-1">{{ exp.position[$i18n.locale] }}</h3>
                  <h4 class="text-subtitle-1 text-grey-darken-1">{{ exp.company }} / {{ exp.date[$i18n.locale] }}</h4>
                </div>
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <ul class="pl-4 mb-4">
                  <li v-for="(mission, j) in exp.missions[$i18n.locale]" :key="j">
                    {{ mission }}
                  </li>
                </ul>
                <p class="text-body-2">{{ $t('experiences.mode.title') }} {{ exp.mode }}</p>
                <p class="text-body-2">{{ $t('experiences.platforms.primary.title') }} {{ exp.platforms.primary }}</p>
                <p class="text-body-2">{{ $t('experiences.platforms.secondary.title') }} {{ exp.platforms.secondary }}</p>
                <p class="text-body-2">{{ $t('experiences.clients.title') }} {{ exp.clients.join(', ') }}, ...</p>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-timeline-item>
      </v-timeline>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import experiencesData from '../datas/experiences.json'

  interface Experience {
    company: string
    position: {
      [key: string]: string
      en: string
      fr: string
    }
    date: {
      [key: string]: string
      en: string
      fr: string
    }
    missions: {
      [key: string]: string[]
      en: string[]
      fr: string[]
    }
    mode: string
    platforms: {
      primary: string
      secondary: string
    }
    clients: string[]
  }

  const experiences: Experience[] = experiencesData.experiences
</script>

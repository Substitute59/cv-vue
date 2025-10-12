<template>
  <v-card class="mb-6" elevation="2">
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-code-tags</v-icon>
      {{ $t('skills.title') }}
    </v-card-title>
    <v-tabs
      v-model="tab"
      bg-color="primary"
    >
      <v-tab
        v-for="skill in skills"
        :key="skill.label.en"
        :value="skill.label.en"
      >{{ skill.label[$i18n.locale] }}</v-tab>
    </v-tabs>
    <v-card-text class="pa-6">
      <v-tabs-window v-model="tab">
        <v-tabs-window-item
          v-for="skill in skills"
          :key="skill.label.en"
          :value="skill.label.en"
        >
          <div v-for="value in Object.keys(skill.values)" :key="value" class="mb-4">
            <div class="d-flex justify-space-between mb-1">
              <span class="text-body-2 font-weight-medium">{{ value }}</span>
              <span class="text-caption text-grey">{{ skill.values[value] }}%</span>
            </div>
            <v-progress-linear
              color="primary"
              height="8"
              :model-value="skill.values[value]"
              rounded
            />
          </div>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import skillsData from '../datas/skills.json'

  interface Skill {
    label: {
      [key: string]: string
      en: string
      fr: string
    }
    values: {
      [key: string]: number | undefined
    }
  }

  const skills: Skill[] = skillsData.skills
</script>

<script lang="ts">
  export default {
    data: () => ({
      tab: null,
    }),
  }
</script>

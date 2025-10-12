<template>
  <v-row>
    <v-col cols="12">
      <v-card class="mb-6" elevation="2">
        <v-card-title class="bg-primary text-white">
          <v-icon class="mr-2">mdi-account</v-icon>
          {{ $t('about.title') }}
        </v-card-title>
        <v-card-text class="pa-6">
          <p class="text-body-1 text-center" v-html="formatText($t('about.text'))" />
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
  function formatText (text: string) {
    return text.replace(/\n/g, '<br>')
  }
</script>

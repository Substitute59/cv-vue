<template>
  <v-app>
    <v-main>
      <v-container class="pa-0" fluid>
        <Informations />
        <v-container class="my-8">
          <About />
          <v-row>
            <v-col cols="12" md="8">
              <Experiences />
              <Education />
            </v-col>
            <v-col cols="12" md="4">
              <Skills />
              <Languages />
              <Hobbies />
            </v-col>
          </v-row>
        </v-container>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
  import About from '../components/about.vue'
  import Education from '../components/education.vue'
  import Experiences from '../components/experiences.vue'
  import Hobbies from '../components/hobbies.vue'
  import Informations from '../components/informations.vue'
  import Languages from '../components/languages.vue'
  import Skills from '../components/skills.vue'

  export default {
    components: {
      About,
      Education,
      Experiences,
      Hobbies,
      Informations,
      Languages,
      Skills,
    },
  }
</script>

<style>
  .v-expansion-panel-title__icon {
    margin-inline-start: 0;
  }
</style>

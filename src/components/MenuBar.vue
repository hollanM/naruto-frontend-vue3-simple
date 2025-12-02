<script setup>
import ocLogo from "/oc-logo-white.png";
import { ref, onMounted } from "vue";

const title = ref("Naruto");

const name = ref("");
const logoURL = ref("");

onMounted(() => {
  logoURL.value = ocLogo;
 
});
</script>

<template>
  <div>
    <v-app-bar app>
      <router-link :to="{ name: 'viewCharacter' }">
        <v-img
          class="mx-2"
          :src="logoURL"
          height="50"
          width="50"
          contain
        ></v-img>
      </router-link>
      <v-toolbar-title class="title">
        {{ title }}
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <div >
        <v-btn class="mx-2" :to="{ name: 'narutoWorld' }">Naruto World Info</v-btn>
        <v-btn class="mx-2" :to="{ name: 'viewCharacter' }">Characters</v-btn>

        <v-btn class="mx-2" :to="{ name: 'jinchurikiInfo' }">Jinchuriki</v-btn>

        <v-btn class="mx-2" :to="{ name: 'akatsukiList' }">Akatsuki</v-btn>

        <v-btn class="mx-2" :to="{ name: 'chakraList' }">Chakra</v-btn>
        <v-btn class="mx-2" :to="{ name: 'addChakraNature' }">Add Chakra Nature</v-btn>
        <v-btn class="mx-2" :to="{ name: 'addJutsu' }">Add Jutsu</v-btn>

         <v-btn class="mx-2" :to="{ name: 'missionList' }">Missions</v-btn>
        <v-btn class="mx-2" :to="{ name: 'addMission' }">Add Mission</v-btn>
      </div>

    </v-app-bar>
  </div>
</template>

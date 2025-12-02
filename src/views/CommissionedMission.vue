<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import MissionServices from "../services/missionServices";

const route = useRoute();
const mission = ref(null);

onMounted(() => {
  MissionServices.get(route.params.id).then((response) => {
    mission.value = response.data;
  });
});
</script>

<template>
  <v-container v-if="mission">
    <v-card>
      <v-card-title>{{ mission.name }}</v-card-title>
      <v-card-text>
        <p><b>Rank:</b> {{ mission.rank }}</p>
        <p><b>Status:</b> {{ mission.status }}</p>
        <p><b>Commissioned Village:</b> {{ mission.commissionedBy?.name }}</p>
        <p><b>Team:</b> {{ mission.team?.name }}</p>
        <p><b>Participants:</b>
        <span v-for="(p, index) in mission.participants" :key="p.id">
          {{ p.name }} {{ p.village?.name }}
          <span v-if="index < mission.participants.length - 1">, </span>
        </span>
      </p>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import MissionServices from "../services/missionServices";
import VillageServices from "../services/villageServices";
import CharacterServices from "../services/characterServices";
import TeamServices from "../services/teamServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const mission = ref({});
const villages = ref([]);
const teams = ref([]);
const characters = ref([]);
const message = ref("Edit mission and click save");

const props = defineProps({
  id: { required: true },
});

const retrieveMission = () => {
  MissionServices.get(props.id)
    .then((res) => {
      mission.value = {
        ...res.data,
        participantIds: res.data.participants?.map(p => p.id) || []
      };
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving mission";
    });
};


const updateMission = () => {
  MissionServices.update(props.id, { ...mission.value })
    .then(() => router.push({ name: "missionList" }))
    .catch((e) => {
      message.value = e.response?.data?.message || "Error updating mission";
    });
};

const cancel = () => {
  router.push({ name: "missionList" });
};

onMounted(() => {
  retrieveMission();
  VillageServices.getAll().then((res) => (villages.value = res.data));
  TeamServices.getAll().then((res) => (teams.value = res.data));
  CharacterServices.getAll().then(res => (characters.value = res.data));
});
</script>

<template>
  <v-container>
    <v-toolbar><v-toolbar-title>Edit Mission</v-toolbar-title></v-toolbar>
    <h4>{{ message }}</h4>
    <v-form v-model="valid" lazy-validation>
      <v-text-field v-model="mission.name" label="Mission Name" required />
      <v-select
        v-model="mission.rank"
        :items="['S', 'A', 'B', 'C', 'D']"
        label="Rank"
        required
      />
      <v-select
        v-model="mission.status"
        :items="['pending', 'in-progress', 'completed', 'failed']"
        label="Status"
        required
      />
      <v-text-field v-model="mission.client" label="Client" />
      <v-textarea v-model="mission.objective" label="Objective" />
      <v-select
        v-model="mission.commissionedVillage"
        :items="villages"
        item-title="name"
        item-value="id"
        label="Commissioned Village"
        required
      />
      <v-select
        v-model="mission.team_id"
        :items="teams"
        item-title="name"
        item-value="id"
        label="Assigned Team"
      />

      <v-select
      v-model="mission.participantIds"
      :items="characters"
      item-title="name"
      item-value="id"
      label="Participants"
      multiple
    />
      <v-btn :disabled="!valid" color="success" @click="updateMission">Save</v-btn>
      <v-btn color="error" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

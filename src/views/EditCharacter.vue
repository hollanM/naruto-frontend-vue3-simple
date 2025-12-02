<script setup>
import { ref, onMounted } from "vue";
import CharacterServices from "../services/characterServices"; 
import ClanServices from "../services/clanServices";
import VillageServices from "../services/villageServices";
import TeamServices from "../services/teamServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const character = ref({});
const clans = ref([]);
const villages = ref([]);
const teams = ref([]);

const message = ref("Edit character and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveCharacter = async () => {
  try {
    const response = await CharacterServices.get(props.id);
    character.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving character";
  }
};

const retrieveClans = async () => {
  try {
    const response = await ClanServices.getAll();
    clans.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving clans";
  }
};

const retrieveVillages = async () => {
  try {
    const response = await VillageServices.getAll();
    villages.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving villages";
  }
};

const retrieveTeams = async () => {
  try {
    const response = await TeamServices.getAll();
    teams.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving teams";
  }
};

const updateCharacter = async () => {
  const data = {
    name: character.value.name,
    sex: character.value.sex,
    health: character.value.health,
    rank: character.value.rank,
    clan_id: character.value.clan_id,
    village_id: character.value.village_id,
    team_id: character.value.team_id,
  };
  try {
    await CharacterServices.update(props.id, data);
    router.push({ name: "viewCharacter" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating character";
  }
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

onMounted(() => {
  retrieveCharacter();
  retrieveClans();
  retrieveVillages();
  retrieveTeams();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Character Edit</v-toolbar-title>
      </v-toolbar>
      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="character.name"
          id="name"
          :counter="50"
          label="Name"
          required
        ></v-text-field>

        <v-select
          v-model="character.sex"
          :items="['male', 'female']"
          label="Sex"
          required
        ></v-select>

        <v-select
          v-model="character.health"
          :items="['alive', 'dead', 'sealed', 'reanimated']"
          label="Health"
          required
        ></v-select>

        <v-select
          v-model="character.rank"
          :items="['genin', 'chunin', 'jonin', 'kage', 'anbu', 'rogue', 'civilian']"
          label="Rank"
          required
        ></v-select>

        <v-select
          v-model="character.clan_id"
          :items="clans"
          item-title="name"
          item-value="id"
          label="Clan"
        ></v-select>

        <v-select
          v-model="character.village_id"
          :items="villages"
          item-title="name"
          item-value="id"
          label="Village"
        ></v-select>

        <v-select
          v-model="character.team_id"
          :items="teams"
          item-title="name"
          item-value="id"
          label="Team"
        ></v-select>

        
        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateCharacter"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

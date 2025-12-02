<script setup>
import { ref, onMounted } from "vue";
import CharacterServices from "../services/characterServices"; 
import ClanServices from "../services/clanServices";
import VillageServices from "../services/villageServices";
import TeamServices from "../services/teamServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const character = ref({
  id: null,
  name: "",
  sex: "male",
  health: "alive",
  rank: "civilian",
  clan_id: null,
  village_id: null,
  team_id: null,
});

const message = ref("Enter character data and click save");

const clans = ref([]);
const villages = ref([]);
const teams = ref([]); 

const saveCharacter = () => {
  const data = { ...character.value };

  CharacterServices.create(data)
    .then((response) => {
      character.value.id = response.data.id;
      console.log("Character added:", response.data);
      router.push({ name: "viewCharacter" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving character";
    });
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

onMounted(() => {
  ClanServices.getAll()
    .then((response) => {
      clans.value = response.data;
    })
    .catch((e) => {
      console.error("Error loading clans:", e);
    });

  VillageServices.getAll()
    .then((response) => {
      villages.value = response.data;
    })
    .catch((e) => {
      console.error("Error loading villages:", e);
    });

    TeamServices.getAll()
    .then((response) => {
      teams.value = response.data;
    })
    .catch((e) => {
      console.error("Error loading teams:", e);
    });
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Create Character</v-toolbar-title>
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
          :items="['genin', 'chunin', 'jonin', 'kage', 'anbu', 'rogue', 'civilian', 'kunoichi']"
          label="Rank"
          required
        ></v-select>

        <v-select
          v-model="character.clan_id"
          :items="clans"
          item-title="name"
          item-value="id"
          label="Clan"
          required
        ></v-select>

        <v-select
          v-model="character.team_id"
          :items="teams"
          item-title="name"
          item-value="id"
          label="Team"
        ></v-select>

        <v-select
          v-model="character.village_id"
          :items="villages"
          item-title="name"
          item-value="id"
          label="Village"
          required
        ></v-select>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="saveCharacter"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

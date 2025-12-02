<script setup>
import CharacterServices from "../services/characterServices";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const character = ref([]);
const message = ref("View or Edit Character");

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveCharacters = () => {
  CharacterServices.getAll()
    .then((response) => {
      character.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving character";
    });
};

const editCharacter = (id) => {
  router.push({ name: "editCharacter", params: { id } });
};


const addCharacter = () => {
  router.push({ name: "createCharacter" });
};

const addVillage = () => {
  router.push({ name: "addVillage" });
};

const addClan = () => {
  router.push({ name: "addClan" });
};

const addTeam = () => {
  router.push({ name: "addTeam" });
};

const addSummon = () => {
  router.push({ name: "addSummon" });
};

const deleteCharacter = (id) => {
  CharacterServices.delete(id)
    .then(() => {
      retrieveCharacters();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting character";
    });
};

onMounted(() => {
  retrieveCharacters();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Characters</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn color="success" @click="addCharacter">Create Character</v-btn>
          <v-btn color="info" @click="addVillage">Add Village</v-btn>
          <v-btn color="warning" @click="addClan">Add Clan</v-btn>
          <v-btn color="red" @click="addTeam">Add Team</v-btn>
          <v-btn color="purple" @click="addSummon">Add Summon</v-btn>
      </v-toolbar>

      <br />
      <h4>{{ message }}</h4>
      <br />

      <v-row>
        <v-col
          v-for="char in character"
          :key="char.id"
          cols="12"
          sm="6"
          md="4"
        >
          <v-card>
            <v-card-title class="d-flex align-center justify-space-between">
              <span class="text-h6">{{ char.name }}</span>
              <div>
                <v-btn
                  class="mx-1"
                  color="primary"
                  @click="editCharacter(char.id)"
                >
                  Edit
                </v-btn>
                <v-btn
                  class="mx-1"
                  color="error"
                  @click="deleteCharacter(char.id)"
                >
                  Delete
                </v-btn>
              </div>
            </v-card-title>

            <v-card-text>
              <v-row>
                <v-col cols="6"><b>Sex</b> {{ char.sex }}</v-col>
                <v-col cols="6"><b>Health</b> {{ char.health }}</v-col>
                <v-col cols="6"><b>Rank</b> {{ char.rank }}</v-col>
                <v-col cols="6"><b>Clan</b> {{ char.clan?.name }}</v-col>
                <v-col cols="6"><b>Village</b> {{ char.village?.name }}</v-col>
                <v-col cols="6"><b>Team</b> {{ char.team?.name }}</v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
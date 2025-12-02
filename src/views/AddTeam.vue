<script setup>
import { ref, onMounted } from "vue";
import TeamServices from "../services/teamServices";
import VillageServices from "../services/villageServices";
import CharacterServices from "../services/characterServices"; 
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const team = ref({
  id: null,
  name: "",
  team_leader: null,  
  village_id: null,  
});

const message = ref("Enter team data and click save");

const villages = ref([]);
const characters = ref([]);

const saveTeam = () => {
  const data = { ...team.value };

  TeamServices.create(data)
    .then((response) => {
      team.value.id = response.data.id;
      console.log("Team added:", response.data);
      router.push({ name: "narutoWorld" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving team";
    });
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

onMounted(() => {
  VillageServices.getAll()
    .then((response) => {
      villages.value = response.data;
    })
    .catch((e) => {
      console.error("Error loading villages:", e);
    });

  CharacterServices.getAll()
    .then((response) => {
      characters.value = response.data;
    })
    .catch((e) => {
      console.error("Error loading characters:", e);
    });
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Add Team</v-toolbar-title>
      </v-toolbar>

      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="team.name"
          id="name"
          :counter="50"
          label="Team Name"
          required
        ></v-text-field>

        <v-select
          v-model="team.team_leader"
          :items="characters"
          item-title="name"
          item-value="id"
          label="Team Leader"
          required
        ></v-select>

        <v-select
          v-model="team.village_id"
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
          @click="saveTeam"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

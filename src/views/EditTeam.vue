<script setup>
import { ref, onMounted } from "vue";
import TeamServices from "../services/teamServices";      
import VillageServices from "../services/villageServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const team = ref({});
const message = ref("Edit team and click save");

const villages = ref([]);
const characters = ref([]);

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveTeam = async () => {
  try {
    const response = await TeamServices.get(props.id);
    team.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving team";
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

const retrieveCharacters = async () => {
  try {
    const response = await CharacterServices.getAll();
    characters.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving characters";
  }
};

const updateTeam = async () => {
  const data = {
    name: team.value.name,
    team_leader: team.value.team_leader,
    village_id: team.value.village_id,
  };
  try {
    await TeamServices.update(props.id, data);
    router.push({ name: "narutoWorld" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating team";
  }
};

const cancel = () => {
  router.push({ name: "narutoWorld" });
};

onMounted(() => {
  retrieveTeam();
  retrieveVillages();
  retrieveCharacters();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Team Edit</v-toolbar-title>
      </v-toolbar>
      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <!-- Team Name -->
        <v-text-field
          v-model="team.name"
          id="name"
          :counter="100"
          label="Team Name"
          required
        ></v-text-field>

        <!-- Team Leader Dropdown -->
        <v-select
          v-model="team.team_leader"
          :items="characters"
          item-title="name"
          item-value="id"
          label="Team Leader (Character)"
          required
        ></v-select>

        <!-- Village Dropdown -->
        <v-select
          v-model="team.village_id"
          :items="villages"
          item-title="name"
          item-value="id"
          label="Village"
          required
        ></v-select>

        <!-- Actions -->
        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateTeam"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

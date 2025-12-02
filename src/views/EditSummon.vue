<script setup>
import { ref, onMounted } from "vue";
import SummonServices from "../services/summonServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const summon = ref({});
const message = ref("Edit summon and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const characters = ref([]);

const retrieveSummon = async () => {
  try {
    const response = await SummonServices.get(props.id);
    summon.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving summon";
  }
};

const updateSummon = async () => {
  const data = {
    name: summon.value.name,
    species: summon.value.species,
    description: summon.value.description,
    character_id: summon.value.character_id,
  };
  try {
    await SummonServices.update(props.id, data);
    router.push({ name: "viewSummon" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating summon";
  }
};

const cancel = () => {
  router.push({ name: "viewSummon" });
};

onMounted(() => {
  retrieveSummon();
  CharacterServices.getAll()
    .then((response) => {
      characters.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading characters";
    });
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Summon Edit</v-toolbar-title>
      </v-toolbar>
      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="summon.name"
          id="name"
          :counter="100"
          label="Summon Name"
          required
        ></v-text-field>

        <v-text-field
          v-model="summon.species"
          id="species"
          :counter="200"
          label="Species"
        ></v-text-field>

        <v-textarea
          v-model="summon.description"
          id="description"
          label="Description"
          rows="3"
        ></v-textarea>

        <v-select
          v-model="summon.character_id"
          :items="characters"
          item-title="name"
          item-value="id"
          label="Character"
          required
        ></v-select>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateSummon"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

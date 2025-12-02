<script setup>
import { ref, onMounted } from "vue";
import SummonServices from "../services/summonServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const summon = ref({
  id: null,
  name: "",
  species: "",
  description: "",
  character_id: null,
});

const characters = ref([]);
const message = ref("Enter summon data and click save");

const saveSummon = () => {
  const data = { ...summon.value };

  SummonServices.create(data)
    .then((response) => {
      summon.value.id = response.data.id;
      console.log("Summon added:", response.data);
      router.push({ name: "viewCharacter" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving summon";
    });
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

const retrieveCharacters = async () => {
  try {
    const response = await CharacterServices.getAll();
    characters.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving characters";
  }
};

onMounted(() => {
  retrieveCharacters();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Summon Add</v-toolbar-title>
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
          @click="saveSummon"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

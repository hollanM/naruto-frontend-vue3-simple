<script setup>
import { ref, onMounted } from "vue";
import JutsuServices from "../services/jutsuServices";
import ChakraNatureServices from "../services/chakraNatureServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const jutsu = ref({
  id: null,
  name: "",
  type: "",
  description: "",
  chakraNature_id: null,
  characterIds: []
});

const chakraNatures = ref([]);
const characters = ref([]);
const message = ref("Enter jutsu data and click save");

const saveJutsu = () => {
  const data = { ...jutsu.value };
  JutsuServices.create(data)
    .then((response) => {
      jutsu.value.id = response.data.id;
      router.push({ name: "chakraList" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving jutsu";
    });
};

const cancel = () => {
  router.push({ name: "chakraList" });
};

onMounted(() => {
  ChakraNatureServices.getAll().then((res) => (chakraNatures.value = res.data));
  CharacterServices.getAll().then((res) => (characters.value = res.data));
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Jutsu Add</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field v-model="jutsu.name" label="Jutsu Name" required />
      <v-select
        v-model="jutsu.type"
        :items="['ninjutsu','taijutsu','genjutsu','kenjutsu','senjutsu','fuinjutsu','medical','space-time']"
        label="Type"
        required
      />
      <v-textarea v-model="jutsu.description" label="Description" rows="3" />

      <v-select
        v-model="jutsu.chakraNature_id"
        :items="chakraNatures"
        item-title="nature"
        item-value="id"
        label="Chakra Nature"
      />

      <v-select
        v-model="jutsu.characterIds"
        :items="characters"
        item-title="name"
        item-value="id"
        label="Characters who know this Jutsu"
        multiple
        chips
      />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="saveJutsu">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

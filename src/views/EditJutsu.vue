<script setup>
import { ref, onMounted } from "vue";
import JutsuServices from "../services/jutsuServices";
import ChakraNatureServices from "../services/chakraNatureServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const jutsu = ref({});
const chakraNatures = ref([]);
const characters = ref([]);
const message = ref("Edit jutsu and click save");

const props = defineProps({
  id: { required: true },
});

const retrieveJutsu = async () => {
  try {
    const response = await JutsuServices.get(props.id);
    jutsu.value = response.data;
    jutsu.value.characterIds = response.data.users?.map((u) => u.id) || [];
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving jutsu";
  }
};

const updateJutsu = async () => {
  const data = {
    name: jutsu.value.name,
    type: jutsu.value.type,
    description: jutsu.value.description,
    chakraNature_id: jutsu.value.chakraNature_id,
    characterIds: jutsu.value.characterIds
  };
  try {
    await JutsuServices.update(props.id, data);
    router.push({ name: "chakraList" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating jutsu";
  }
};

const cancel = () => router.push({ name: "chakraList" });

onMounted(() => {
  retrieveJutsu();
  ChakraNatureServices.getAll().then((res) => (chakraNatures.value = res.data));
  CharacterServices.getAll().then((res) => (characters.value = res.data));
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Jutsu Edit</v-toolbar-title>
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

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="updateJutsu">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

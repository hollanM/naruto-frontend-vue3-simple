<script setup>
import { ref, onMounted } from "vue";
import CharacterServices from "../services/characterServices";
import JinchurikiServices from "../services/jinchurikiServices";
import TailedBeastServices from "../services/tailedBeastServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const jinchuriki = ref({
  id: null,
  seal_type: "",
  status: "alive",
  character_id: null,
  tailedBeast_id: null,
});

const message = ref("Enter Jinchuriki data and click save");

const characters = ref([]);
const tailedBeasts = ref([]);

const saveJinchuriki = () => {
  const data = { ...jinchuriki.value };

  JinchurikiServices.create(data)
    .then((response) => {
      jinchuriki.value.id = response.data.id;
      console.log("Jinchuriki added:", response.data);
      router.push({ name: "jinchurikiInfo" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving jinchuriki";
    });
};

const cancel = () => {
  router.push({ name: "jinchurikiInfo" });
};

onMounted(() => {
  CharacterServices.getAll()
    .then((response) => {
      characters.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading characters";
    });

  TailedBeastServices.getAll()
    .then((response) => {
      console.log("Loaded tailed beasts:", response.data); 
      tailedBeasts.value = response.data.map(tb => ({
        id: tb.id,
        name: tb.name || tb.animal 
      }));
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading tailed beasts";
    });
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Add Jinchuriki</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field
        v-model="jinchuriki.seal_type"
        label="Seal Type"
        required
      />

      <v-select
        v-model="jinchuriki.status"
        :items="['alive', 'former', 'deceased']"
        label="Status"
        required
      />

      <v-select
        v-model="jinchuriki.character_id"
        :items="characters"
        item-title="name"
        item-value="id"
        label="Character"
        required
      />

      <v-select
        v-model="jinchuriki.tailedBeast_id"
        :items="tailedBeasts"
        item-title="name"
        item-value="id"
        label="Tailed Beast"
        required
      />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="saveJinchuriki">
        Save
      </v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

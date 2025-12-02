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
const message = ref("Edit Jinchuriki and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const characters = ref([]);
const tailedBeasts = ref([]);

const retrieveJinchuriki = async () => {
  try {
    const response = await JinchurikiServices.get(props.id);
    jinchuriki.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving jinchuriki";
  }
};

const updateJinchuriki = async () => {
  const data = {
    seal_type: jinchuriki.value.seal_type,
    status: jinchuriki.value.status,
    character_id: jinchuriki.value.character_id,
    tailedBeast_id: jinchuriki.value.tailedBeast_id,
  };
  try {
    await JinchurikiServices.update(props.id, data);
    router.push({ name: "jinchurikiInfo" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating jinchuriki";
  }
};

const cancel = () => {
  router.push({ name: "jinchurikiInfo" });
};

onMounted(() => {
  retrieveJinchuriki();

  CharacterServices.getAll()
    .then((response) => {
      characters.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading characters";
    });

  TailedBeastServices.getAll()
    .then((response) => {
      tailedBeasts.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading tailed beasts";
    });
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Edit Jinchuriki</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field v-model="jinchuriki.seal_type" label="Seal Type" required />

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

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="updateJinchuriki">
        Save
      </v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

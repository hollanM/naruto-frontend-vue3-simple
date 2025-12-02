<script setup>
import { ref, onMounted } from "vue";
import TailedBeastServices from "../services/tailedBeastServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const tailedBeast = ref({
  id: null,
  animal: "",
  name: "",
  description: "",
  status: "alive",
  chakraNature_id: null,
});
const message = ref("Edit Tailed Beast and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveTailedBeast = async () => {
  try {
    const response = await TailedBeastServices.get(props.id);
    tailedBeast.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving tailed beast";
  }
};

const updateTailedBeast = async () => {
  const data = {
    animal: tailedBeast.value.animal,
    name: tailedBeast.value.name,
    description: tailedBeast.value.description,
    status: tailedBeast.value.status,
    chakraNature_id: tailedBeast.value.chakraNature_id,
  };
  try {
    await TailedBeastServices.update(props.id, data);
    router.push({ name: "jinchurikiInfo" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating tailed beast";
  }
};

const cancel = () => {
  router.push({ name: "jinchurikiInfo" });
};

onMounted(() => {
  retrieveTailedBeast();
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Edit Tailed Beast</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field v-model="tailedBeast.animal" label="Animal" required />
      <v-text-field v-model="tailedBeast.name" label="Name" required />
      <v-textarea v-model="tailedBeast.description" label="Description" />

      <v-select
        v-model="tailedBeast.status"
        :items="['alive', 'sealed', 'deceased']"
        label="Status"
        required
      />

      <v-text-field
        v-model="tailedBeast.chakraNature_id"
        label="Chakra Nature ID"
        type="number"
        required
      />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="updateTailedBeast">
        Save
      </v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

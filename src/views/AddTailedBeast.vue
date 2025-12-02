<script setup>
import { ref, onMounted } from "vue";
import TailedBeastServices from "../services/tailedBeastServices";
import ChakraNatureServices from "../services/chakraNatureServices";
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

const message = ref("Enter Tailed Beast data and click save");
const chakraNatures = ref([]);

const saveTailedBeast = () => {
  const data = { ...tailedBeast.value };

  TailedBeastServices.create(data)
    .then((response) => {
      tailedBeast.value.id = response.data.id;
      console.log("Tailed Beast added:", response.data);
      router.push({ name: "jinchurikiInfo" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving tailed beast";
    });
};

const cancel = () => {
  router.push({ name: "jinchurikiInfo" });
};

onMounted(() => {
  ChakraNatureServices.getAll()
    .then((response) => {
      console.log("Loaded chakra natures:", response.data);
      chakraNatures.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading chakra natures";
    });
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Add Tailed Beast</v-toolbar-title>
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

     <v-select
        v-model="tailedBeast.chakraNature_id"
        :items="chakraNatures"
        item-title="nature" 
        item-value="id"
        label="Chakra Nature"
        required
      />


      <v-btn :disabled="!valid" color="success" class="mr-4" @click="saveTailedBeast">
        Save
      </v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

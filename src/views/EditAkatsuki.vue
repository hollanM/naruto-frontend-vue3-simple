<script setup>
import { ref, onMounted } from "vue";
import AkatsukiServices from "../services/akatsukiServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const akatsuki = ref({});
const message = ref("Edit Akatsuki and click save");

const props = defineProps({
  id: { required: true },
});

const retrieveAkatsuki = async () => {
  try {
    const response = await AkatsukiServices.get(props.id);
    akatsuki.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving Akatsuki";
  }
};

const updateAkatsuki = async () => {
  const data = {
    founder: akatsuki.value.founder,
    goal: akatsuki.value.goal
  };
  try {
    await AkatsukiServices.update(props.id, data);
    router.push({ name: "akatsukiList" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating Akatsuki";
  }
};

const cancel = () => router.push({ name: "akatsukiList" });

onMounted(() => {
  retrieveAkatsuki();
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Akatsuki Edit</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field v-model="akatsuki.founder" label="Founder" required />
      <v-textarea v-model="akatsuki.goal" label="Goal" rows="3" />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="updateAkatsuki">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

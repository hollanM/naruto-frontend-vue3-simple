<script setup>
import { ref } from "vue";
import AkatsukiServices from "../services/akatsukiServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const akatsuki = ref({
  id: null,
  founder: "",
  goal: ""
});

const message = ref("Enter Akatsuki data and click save");

const saveAkatsuki = () => {
  const data = { ...akatsuki.value };
  AkatsukiServices.create(data)
    .then((response) => {
      akatsuki.value.id = response.data.id;
      router.push({ name: "akatsukiList" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving Akatsuki";
    });
};

const cancel = () => router.push({ name: "akatsukiList" });
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Akatsuki Add</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field v-model="akatsuki.founder" label="Founder" required />
      <v-textarea v-model="akatsuki.goal" label="Goal" rows="3" />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="saveAkatsuki">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

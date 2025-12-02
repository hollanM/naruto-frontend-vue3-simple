<script setup>
import { ref, onMounted } from "vue";
import AkatsukiMemberServices from "../services/akatsukiMemberServices";
import AkatsukiServices from "../services/akatsukiServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const member = ref({
  id: null,
  character_id: null,
  akatsuki_id: null,
  status: "active"
});

const akatsukis = ref([]);
const characters = ref([]);
const message = ref("Assign a character to an Akatsuki group");

const saveMember = () => {
  const data = { ...member.value };
  AkatsukiMemberServices.create(data)
    .then((response) => {
      member.value.id = response.data.id;
      router.push({ name: "akatsukiList" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving member";
    });
};

const cancel = () => router.push({ name: "akatsukiList" });

onMounted(() => {
  AkatsukiServices.getAll().then((res) => (akatsukis.value = res.data));
  CharacterServices.getAll().then((res) => (characters.value = res.data));
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Akatsuki Member Add</v-toolbar-title>
    </v-toolbar>

    <h4>{{ message }}</h4>

    <v-form ref="form" v-model="valid" lazy-validation>
      <v-select
        v-model="member.akatsuki_id"
        :items="akatsukis"
        item-title="founder"
        item-value="id"
        label="Akatsuki Group"
        required
      />
      <v-select
        v-model="member.character_id"
        :items="characters"
        item-title="name"
        item-value="id"
        label="Character"
        required
      />
      <v-select
        v-model="member.status"
        :items="['active','former','deceased']"
        label="Status"
        required
      />

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="saveMember">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

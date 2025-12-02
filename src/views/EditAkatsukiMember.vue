<script setup>
import { ref, onMounted } from "vue";
import AkatsukiMemberServices from "../services/akatsukiMemberServices";
import AkatsukiServices from "../services/akatsukiServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const member = ref({});
const akatsukis = ref([]);
const characters = ref([]);
const message = ref("Edit Akatsuki Member and click save");

const props = defineProps({
  id: { required: true },
});

const retrieveMember = async () => {
  try {
    const response = await AkatsukiMemberServices.get(props.id);
    member.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving member";
  }
};

const updateMember = async () => {
  const data = {
    character_id: member.value.character_id,
    akatsuki_id: member.value.akatsuki_id,
    status: member.value.status
  };
  try {
    await AkatsukiMemberServices.update(props.id, data);
    router.push({ name: "akatsukiMemberList" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating member";
  }
};

const cancel = () => router.push({ name: "akatsukiMemberList" });

onMounted(() => {
  retrieveMember();
  AkatsukiServices.getAll().then((res) => (akatsukis.value = res.data));
  CharacterServices.getAll().then((res) => (characters.value = res.data));
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Akatsuki Member Edit</v-toolbar-title>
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

      <v-btn :disabled="!valid" color="success" class="mr-4" @click="updateMember">Save</v-btn>
      <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import ClanServices from "../services/clanServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const clan = ref({});
const message = ref("Edit clan and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveClan = async () => {
  try {
    const response = await ClanServices.get(props.id);
    clan.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving clan";
  }
};

const updateClan = async () => {
  const data = {
    name: clan.value.name,
    leader: clan.value.leader,
    kekkeiGenkai: clan.value.kekkeiGenkai,
    village_id: clan.value.village_id,
  };
  try {
    await ClanServices.update(props.id, data);
    router.push({ name: "narutoWorld" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating clan";
  }
};

const cancel = () => {
  router.push({ name: "narutoWorld" });
};

onMounted(() => {
  retrieveClan();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Clan Edit</v-toolbar-title>
      </v-toolbar>
      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="clan.name"
          id="name"
          :counter="100"
          label="Clan Name"
          required
        ></v-text-field>

        <v-text-field
          v-model="clan.leader"
          id="leader"
          :counter="150"
          label="Leader"
        ></v-text-field>

        <v-text-field
          v-model="clan.kekkeiGenkai"
          id="kekkeiGenkai"
          :counter="100"
          label="Kekkei Genkai"
        ></v-text-field>

        <v-select
          v-model="clan.village_id"
          :items="villages"
          item-title="name"
          item-value="id"
          label="Village"
          required
        ></v-select>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateClan"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

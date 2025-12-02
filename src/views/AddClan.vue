<script setup>
import { ref, onMounted } from "vue";
import ClanServices from "../services/clanServices";
import VillageServices from "../services/villageServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const clan = ref({
  id: null,
  name: "",
  leader: "",
  kekkeiGenkai: "",
  village_id: null,
});

const villages = ref([]);
const message = ref("Enter clan data and click save");

const saveClan = () => {
  const data = { ...clan.value };

  ClanServices.create(data)
    .then((response) => {
      clan.value.id = response.data.id;
      console.log("Clan added:", response.data);
      router.push({ name: "narutoWorld" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving clan";
    });
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

const retrieveVillages = async () => {
  try {
    const response = await VillageServices.getAll();
    villages.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving villages";
  }
};

onMounted(() => {
  retrieveVillages();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Clan Add</v-toolbar-title>
      </v-toolbar>

      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="clan.name"
          id="name"
          :counter="50"
          label="Clan Name"
          required
        ></v-text-field>

        <v-text-field
          v-model="clan.leader"
          id="leader"
          :counter="50"
          label="Leader"
        ></v-text-field>

        <v-text-field
          v-model="clan.kekkeiGenkai"
          id="kekkeiGenkai"
          :counter="50"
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
          @click="saveClan"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

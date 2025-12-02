<script setup>
import { ref, onMounted } from "vue";
import VillageServices from "../services/villageServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const village = ref({
  id: null,
  name: "",
  country: "",
  hokage: null,
});

const message = ref("Enter village data and click save");

const characters = ref([]);

const saveVillage = () => {
  const data = { ...village.value };

  VillageServices.create(data)
    .then((response) => {
      village.value.id = response.data.id;
      console.log("Village added:", response.data);
      router.push({ name: "narutoWorld" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving village";
    });
};

const cancel = () => {
  router.push({ name: "viewCharacter" });
};

onMounted(() => {
  CharacterServices.getAll()
    .then((response) => {
      characters.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error loading characters";
    });
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Village Add</v-toolbar-title>
      </v-toolbar>

      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-text-field
          v-model="village.name"
          id="name"
          :counter="50"
          label="Village Name"
          required
        ></v-text-field>

        <v-text-field
          v-model="village.country"
          id="country"
          :counter="100"
          label="Country"
        ></v-text-field>

        <v-select
          v-model="village.hokage"
          :items="characters"
          item-title="name"
          item-value="id"
          label="Hokage"
          required
        ></v-select>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="saveVillage"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

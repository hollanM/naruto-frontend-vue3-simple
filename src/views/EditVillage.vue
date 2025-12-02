<script setup>
import { ref, onMounted } from "vue";
import VillageServices from "../services/villageServices";
import CharacterServices from "../services/characterServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const village = ref({});
const message = ref("Edit village and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const characters = ref([]);

const retrieveVillage = async () => {
  try {
    const response = await VillageServices.get(props.id);
    village.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving village";
  }
};

const updateVillage = async () => {
  const data = {
    name: village.value.name,
    country: village.value.country,
    hokage: village.value.hokage,
  };
  try {
    await VillageServices.update(props.id, data);
    router.push({ name: "narutoWorld" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating village";
  }
};

const cancel = () => {
  router.push({ name: "narutoWorld" });
};

onMounted(() => {
  retrieveVillage();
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
        <v-toolbar-title>Village Edit</v-toolbar-title>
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
          :counter="50"
          label="Country"
        ></v-text-field>

        <v-select
          v-model="village.hokage"
          :items="characters"
          item-title="name"
          item-value="id"
          label="Hokage (Character)"
          required
        ></v-select>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateVillage"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

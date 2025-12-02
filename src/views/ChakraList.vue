<script setup>
import { ref, onMounted } from "vue";
import ChakraNatureServices from "../services/chakraNatureServices";
import JutsuServices from "../services/jutsuServices";
import { useRouter } from "vue-router";

const router = useRouter();
const chakraNatures = ref([]);
const jutsus = ref([]);
const message = ref("Search, Edit or Delete Chakra Natures and Jutsu");


const editChakra = (chakra) => {
  router.push({ name: "editChakraNature", params: { id: chakra.id } });
};

const deleteChakra = (chakra) => {
  ChakraNatureServices.delete(chakra.id)
    .then(() => retrieveChakraNatures())
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting chakra nature";
    });
};

const retrieveChakraNatures = () => {
  ChakraNatureServices.getAll()
    .then((res) => (chakraNatures.value = res.data))
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving chakra natures";
    });
};


const editJutsu = (jutsu) => {
  router.push({ name: "editJutsu", params: { id: jutsu.id } });
};

const deleteJutsu = (jutsu) => {
  JutsuServices.delete(jutsu.id)
    .then(() => retrieveJutsus())
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting jutsu";
    });
};

const retrieveJutsus = () => {
  JutsuServices.getAll()
    .then((res) => (jutsus.value = res.data))
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving jutsu";
    });
};


//showing join info
const viewJutsu = (jutsu) => {
  router.push({ name: "viewJutsu", params: { id: jutsu.id } });
};

onMounted(() => {
  retrieveChakraNatures();
  retrieveJutsus();
});
</script>

<template>
  <v-container>
    <v-card>
      <v-card-title>Chakra Natures</v-card-title>
      <v-card-text><b>{{ message }}</b></v-card-text>
      <v-table>
        <thead>
          <tr>
            <th class="text-left">Type</th>
            <th class="text-left">Nature</th>
            <th class="text-left">Description</th>
            <th class="text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="chakra in chakraNatures" :key="chakra.id">
            <td>{{ chakra.type }}</td>
            <td>{{ chakra.nature }}</td>
            <td>{{ chakra.description }}</td>
            <td>
              <v-icon small class="mx-4" @click="editChakra(chakra)">mdi-pencil</v-icon>
              <v-icon small class="mx-4" @click="deleteChakra(chakra)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="mt-6">
      <v-card-title>Jutsu</v-card-title>
      <v-card-text><b>{{ message }}</b></v-card-text>
      <v-table>
        <thead>
          <tr>
            <th class="text-left">Name</th>
            <th class="text-left">Type</th>
            <th class="text-left">Description</th>
            <th class="text-left">Chakra Nature</th>
            <th class="text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="jutsu in jutsus" :key="jutsu.id">
            <td>{{ jutsu.name }}</td>
            <td>{{ jutsu.type }}</td>
            <td>{{ jutsu.description }}</td>
            <td>{{ jutsu.chakraNature?.nature }}</td>
            <td>
              <v-icon small class="mx-4" @click="editJutsu(jutsu)">mdi-pencil</v-icon>
              <v-icon small class="mx-4" @click="viewJutsu(jutsu)">mdi-eye</v-icon>
              <v-icon small class="mx-4" @click="deleteJutsu(jutsu)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>
</template>

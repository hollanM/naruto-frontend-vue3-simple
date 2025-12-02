<script setup>
import { ref, onMounted } from "vue";
import JinchurikiServices from "../services/jinchurikiServices";
import TailedBeastServices from "../services/tailedBeastServices";
import { useRouter } from "vue-router";

const router = useRouter();
const jinchurikis = ref([]);
const tailedBeasts = ref([]);
const message = ref("View, Edit or Delete Jinchuriki and their tailed beasts");

const retrieveJinchurikis = () => {
  JinchurikiServices.getAll()
    .then((response) => {
      jinchurikis.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving Jinchuriki";
    });
};

const retrieveTailedBeasts = () => {
  TailedBeastServices.getAll()
    .then((response) => {
      tailedBeasts.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving tailed beasts";
    });
};

const editJinchuriki = (id) => {
  router.push({ name: "editJinchuriki", params: { id } });
};

const addJinchuriki = () => {
  router.push({ name: "addJinchuriki" });
};

const addTailedBeast = () => {
  router.push({ name: "addTailedBeast" });
};

const deleteJinchuriki = (id) => {
  JinchurikiServices.delete(id)
    .then(() => {
      retrieveJinchurikis();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting Jinchuriki";
    });
};

const deleteTailedBeast = (id) => {
  TailedBeastServices.delete(id)
    .then(() => {
      retrieveTailedBeasts();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting tailed beast";
    });
};


const editTailedBeast = (id) => {
  router.push({ name: "editTailedBeast", params: { id } });
};



onMounted(() => {
  retrieveJinchurikis();
  retrieveTailedBeasts();
});
</script>

<template>
  <v-container>
    <v-toolbar>
      <v-toolbar-title>Jinchuriki & Tailed Beasts</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn color="success" @click="addJinchuriki">Create Jinchuriki</v-btn>
      <v-btn color="info" @click="addTailedBeast">Create Tailed Beast</v-btn>
    </v-toolbar>

    <h4 class="mt-4">{{ message }}</h4>

    <!-- Jinchuriki Cards -->
    <v-row class="mt-4">
      <v-col
        v-for="j in jinchurikis"
        :key="j.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card>
          <v-card-title>
            <span class="text-h6">{{ j.character?.name }}</span>
          </v-card-title>

          <v-card-text>
            <v-row>
              <v-col cols="12"><b>Status:</b> {{ j.status }}</v-col>
              <v-col cols="12"><b>Seal Type:</b> {{ j.seal_type }}</v-col>
              <v-col cols="12">
                <b>Tailed Beast:</b>
                <div v-if="j.tailedBeast">
                  <p><b>Name:</b> {{ j.tailedBeast.name || j.tailedBeast.animal }}</p>
                  <p><b>Animal:</b> {{ j.tailedBeast.animal }}</p>
                  <p><b>Status:</b> {{ j.tailedBeast.status }}</p>
                  <p><b>Description:</b> {{ j.tailedBeast.description }}</p>
                  <p><b>Chakra Nature:</b> {{ j.tailedBeast.beastNature?.nature }}</p>
                </div>
                <span v-else>No beast assigned</span>
              </v-col>
            </v-row>
          </v-card-text>

          <v-card-actions>
            <v-btn color="info" @click="editJinchuriki(j.id)">Edit</v-btn>
            <v-btn color="error" @click="deleteJinchuriki(j.id)">Delete</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mt-6">
      <v-card-title>Tailed Beasts</v-card-title>
      <v-card-text>
        <v-table>
          <thead>
            <tr>
              <th class="text-left">Name</th>
              <th class="text-left">Animal</th>
              <th class="text-left">Status</th>
              <th class="text-left">Description</th>
              <th class="text-left">Chakra Nature</th>
              <th class="text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tb in tailedBeasts" :key="tb.id">
              <td>{{ tb.name || tb.animal }}</td>
              <td>{{ tb.animal }}</td>
              <td>{{ tb.status }}</td>
              <td>{{ tb.description }}</td>
              <td>{{ tb.beastNature?.nature }}</td>
              <td>
                <v-btn small color="info" @click="editTailedBeast(tb.id)">Edit</v-btn>
                <v-btn small color="error" @click="deleteTailedBeast(tb.id)">Delete</v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>
  </v-container>
</template>

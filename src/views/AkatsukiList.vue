<script setup>
import { ref, onMounted } from "vue";
import AkatsukiServices from "../services/akatsukiServices";
import AkatsukiMemberServices from "../services/akatsukiMemberServices";
import { useRouter } from "vue-router";

const router = useRouter();
const akatsukis = ref([]);
const members = ref([]);
const message = ref("View, Edit or Delete Akatsuki groups and members");

const retrieveAkatsukis = () => {
  AkatsukiServices.getAll()
    .then((response) => {
      akatsukis.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving Akatsuki";
    });
};

const retrieveMembers = () => {
  AkatsukiMemberServices.getAll()
    .then((response) => {
      members.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving members";
    });
};

const editAkatsuki = (id) => {
  router.push({ name: "editAkatsuki", params: { id } });
};

const addAkatsuki = () => {
  router.push({ name: "addAkatsuki" });
};

const addAkatsukiMember = () => {
  router.push({ name: "addAkatsukiMember" });
};

const deleteAkatsuki = (id) => {
  AkatsukiServices.delete(id)
    .then(() => {
      retrieveAkatsukis();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting Akatsuki";
    });
};

const deleteMember = (id) => {
  AkatsukiMemberServices.delete(id)
    .then(() => {
      retrieveMembers();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting member";
    });
};

const viewAkatsuki = (id) => {
  router.push({ name: "viewAkatsuki", params: { id } });
};

onMounted(() => {
  retrieveAkatsukis();
  retrieveMembers();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Akatsuki</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn color="success" @click="addAkatsuki">Create Akatsuki</v-btn>
        <v-btn color="info" @click="addAkatsukiMember">Add Akatsuki Member</v-btn>
      </v-toolbar>

      <br />
      <h4>{{ message }}</h4>
      <br />

      <v-row>
        <v-col
          v-for="a in akatsukis"
          :key="a.id"
          cols="12"
          sm="6"
          md="4"
        >
          <v-card>
            <v-card-title>
              <span class="text-h6">Founder: {{ a.founder }}</span>
            </v-card-title>

            <v-card-text>
              <v-row>
                <v-col cols="12"><b>Goal:</b> {{ a.goal }}</v-col>
                <v-col cols="12">
                  <b>Members:</b>
                  <span v-if="a.members?.length">
                    <span v-for="(m, index) in a.members" :key="m.id">
                      {{ m.name }} ({{ m.status }})
                      <span v-if="index < a.members.length - 1">, </span>
                    </span>
                  </span>
                  <span v-else>No members assigned</span>
                </v-col>
              </v-row>
            </v-card-text>

            <v-card-actions>
              <v-btn color="primary" @click="editAkatsuki(a.id)">Edit</v-btn>
              <v-btn color="info" @click="viewAkatsuki(a.id)">View</v-btn>
              <v-btn color="error" @click="deleteAkatsuki(a.id)">Delete</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>

      <v-card class="mt-6">
        <v-card-title>Akatsuki Members</v-card-title>
        <v-card-text>
          <v-table>
            <thead>
              <tr>
                <th class="text-left">Character</th>
                <th class="text-left">Akatsuki Group</th>
                <th class="text-left">Status</th>
                <th class="text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in members" :key="m.id">
                <td>{{ m.character?.name }}</td>
                <td>{{ m.akatsuki?.founder }}</td>
                <td>{{ m.status }}</td>
                <td>
                  <v-btn small color="error" @click="deleteMember(m.id)">Delete</v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card-text>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import VillageServices from "../services/villageServices";
import ClanServices from "../services/clanServices";
import TeamServices from "../services/teamServices";
import SummonServices from "../services/summonServices";

const router = useRouter();

const villages = ref([]);
const clans = ref([]);
const teams = ref([]);
const summons = ref([]);

const message = ref("Manage Villages, Clans, Teams, and Summons");

const retrieveVillages = () => {
  VillageServices.getAll()
    .then((res) => (villages.value = res.data))
    .catch((e) => (message.value = e.response?.data?.message || "Error retrieving villages"));
};
const editVillage = (v) => router.push({ name: "editVillage", params: { id: v.id } });
const deleteVillage = (v) => {
  VillageServices.delete(v.id).then(retrieveVillages);
};

const retrieveClans = () => {
  ClanServices.getAll()
    .then((res) => (clans.value = res.data))
    .catch((e) => (message.value = e.response?.data?.message || "Error retrieving clans"));
};
const editClan = (c) => router.push({ name: "editClan", params: { id: c.id } });
const deleteClan = (c) => {
  ClanServices.delete(c.id).then(retrieveClans);
};

const retrieveTeams = () => {
  TeamServices.getAll()
    .then((res) => (teams.value = res.data))
    .catch((e) => (message.value = e.response?.data?.message || "Error retrieving teams"));
};
const editTeam = (t) => router.push({ name: "editTeam", params: { id: t.id } });
const deleteTeam = (t) => {
  TeamServices.delete(t.id).then(retrieveTeams);
};

const retrieveSummons = () => {
  SummonServices.getAll()
    .then((res) => (summons.value = res.data))
    .catch((e) => (message.value = e.response?.data?.message || "Error retrieving summons"));
};
const editSummon = (s) => router.push({ name: "editSummon", params: { id: s.id } });
const deleteSummon = (s) => {
  SummonServices.delete(s.id).then(retrieveSummons);
};

onMounted(() => {
  retrieveVillages();
  retrieveClans();
  retrieveTeams();
  retrieveSummons();
});
</script>

<template>
  <v-container>
    <h4>{{ message }}</h4>

    <v-card class="mt-6">
      <v-card-title>Villages</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Leader</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="v in villages" :key="v.id">
            <td>{{ v.name }}</td>
            <td>{{ v.hokageCharacter?.name }}</td>
            <td>
              <v-icon small class="mx-2" @click="editVillage(v)">mdi-pencil</v-icon>
              <v-icon small class="mx-2" @click="deleteVillage(v)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="mt-6">
      <v-card-title>Clans</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Village</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in clans" :key="c.id">
            <td>{{ c.name }}</td>
            <td>{{ c.village?.name }}</td>
            <td>
              <v-icon small class="mx-2" @click="editClan(c)">mdi-pencil</v-icon>
              <v-icon small class="mx-2" @click="deleteClan(c)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="mt-6">
      <v-card-title>Teams</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Village</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in teams" :key="t.id">
            <td>{{ t.name }}</td>
            <td>{{ t.village?.name }}</td>
            <td>
              <v-icon small class="mx-2" @click="editTeam(t)">mdi-pencil</v-icon>
              <v-icon small class="mx-2" @click="deleteTeam(t)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-card class="mt-6">
      <v-card-title>Summons</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Summoner</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in summons" :key="s.id">
            <td>{{ s.name }}</td>
            <td>{{ s.type }}</td>
            <td>{{ s.summoner?.name }}</td>
            <td>
              <v-icon small class="mx-2" @click="editSummon(s)">mdi-pencil</v-icon>
              <v-icon small class="mx-2" @click="deleteSummon(s)">mdi-trash-can</v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>
</template>

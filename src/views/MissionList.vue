<script setup>
import MissionServices from "../services/missionServices";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const missions = ref([]);
const message = ref("Search, Edit or Delete Missions");

const editMission = (mission) => {
  router.push({ name: "editMission", params: { id: mission.id } });
};

const deleteMission = (mission) => {
  MissionServices.delete(mission.id)
    .then(() => {
      retrieveMissions();
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error deleting mission";
    });
};

const retrieveMissions = () => {
  MissionServices.getAll()
    .then((response) => {
      missions.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving missions";
    });
};

const viewMission = (mission) => {
  router.push({ name: "commissionedMission", params: { id: mission.id } });
};


onMounted(() => {
  retrieveMissions();
});
</script>

<template>
  <v-container>
    <v-card>
      <v-card-title>Missions</v-card-title>
      <v-card-text>
        <b>{{ message }}</b>
      </v-card-text>
      <v-table>
        <thead>
          <tr>
            <th class="text-left">Name</th>
            <th class="text-left">Rank</th>
            <th class="text-left">Status</th>
            <th class="text-left">Commissioned Village</th>
            <th class="text-left">Team</th>
            <th class="text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="mission in missions" :key="mission.id">
            <td>{{ mission.name }}</td>
            <td>{{ mission.rank }}</td>
            <td>{{ mission.status }}</td>
            <td>{{ mission.commissionedBy?.name }}</td>
            <td>{{ mission.team?.name }}</td>
            <td>
              <v-icon small class="mx-4" @click="editMission(mission)">
                mdi-pencil
              </v-icon>
               <v-icon small class="mx-4" @click="viewMission(mission)">
                  mdi-eye
                </v-icon>
              <v-icon small class="mx-4" @click="deleteMission(mission)">
                mdi-trash-can
              </v-icon>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>
</template>

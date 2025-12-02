<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import JutsuServices from "../services/jutsuServices";

const route = useRoute();
const jutsu = ref(null);
const message = ref("");

onMounted(() => {
  JutsuServices.get(route.params.id)
    .then((response) => {
      jutsu.value = response.data;
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error retrieving jutsu";
    });
});
</script>

<template>
  <v-container v-if="jutsu">
    <v-card>
      <v-card-title>{{ jutsu.name }}</v-card-title>
      <v-card-text>
        <p><b>Type:</b> {{ jutsu.type }}</p>
        <p><b>Description:</b> {{ jutsu.description }}</p>
        <p><b>Chakra Nature:</b> {{ jutsu.chakraNature?.nature }}</p>
        <p><b>Characters who know this Jutsu:</b>
          <span v-for="(c, index) in jutsu.users" :key="c.id">
            {{ c.name }}
            <span v-if="index < jutsu.users.length - 1">, </span>
          </span>
        </p>
      </v-card-text>
    </v-card>
  </v-container>
</template>
<script setup>
import { ref, onMounted } from "vue";
import ChakraNatureServices from "../services/chakraNatureServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);
const chakraNature = ref({});
const message = ref("Edit chakra nature and click save");

const props = defineProps({
  id: {
    required: true,
  },
});

const retrieveChakraNature = async () => {
  try {
    const response = await ChakraNatureServices.get(props.id);
    chakraNature.value = response.data;
  } catch (e) {
    message.value = e.response?.data?.message || "Error retrieving chakra nature";
  }
};

const updateChakraNature = async () => {
  const data = {
    type: chakraNature.value.type,
    nature: chakraNature.value.nature,
    description: chakraNature.value.description
  };
  try {
    await ChakraNatureServices.update(props.id, data);
    router.push({ name: "chakraList" });
  } catch (e) {
    message.value = e.response?.data?.message || "Error updating chakra nature";
  }
};

const cancel = () => {
  router.push({ name: "chakraList" });
};

onMounted(() => {
  retrieveChakraNature();
});
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Chakra Nature Edit</v-toolbar-title>
      </v-toolbar>
      <br />
      <h4>{{ message }}</h4>
      <br />
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-select
          v-model="chakraNature.type"
          :items="['basic', 'kekkei-genkai', 'kekkei-tota']"
          label="Type"
          required
        ></v-select>

        <v-text-field
          v-model="chakraNature.nature"
          id="nature"
          :counter="100"
          label="Nature"
          required
        ></v-text-field>

        <v-textarea
          v-model="chakraNature.description"
          id="description"
          label="Description"
          rows="3"
        ></v-textarea>

        <v-btn
          :disabled="!valid"
          color="success"
          class="mr-4"
          @click="updateChakraNature"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ChakraNatureServices from "../services/chakraNatureServices";
import { useRouter } from "vue-router";

const router = useRouter();
const valid = ref(false);

const chakraNature = ref({
  id: null,
  type: "",
  nature: "",
  description: ""
});

const message = ref("Enter chakra nature data and click save");

const saveChakraNature = () => {
  const data = { ...chakraNature.value };

  ChakraNatureServices.create(data)
    .then((response) => {
      chakraNature.value.id = response.data.id;
      console.log("ChakraNature added:", response.data);
      router.push({ name: "chakraList" });
    })
    .catch((e) => {
      message.value = e.response?.data?.message || "Error saving chakra nature";
    });
};

const cancel = () => {
  router.push({ name: "chakraList" });
};
</script>

<template>
  <div>
    <v-container>
      <v-toolbar>
        <v-toolbar-title>Chakra Nature Add</v-toolbar-title>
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
          @click="saveChakraNature"
        >
          Save
        </v-btn>

        <v-btn color="error" class="mr-4" @click="cancel">Cancel</v-btn>
      </v-form>
    </v-container>
  </div>
</template>

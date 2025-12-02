import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/jutsus"); // plural to match backend route
  },
  get(id) {
    return apiClient.get(`/jutsus/${id}`);
  },
  create(data) {
    return apiClient.post("/jutsus", data);
  },
  update(id, data) {
    return apiClient.put(`/jutsus/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/jutsus/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/jutsus");
  },
  findByName(name) {
    return apiClient.get(`/jutsus?name=${name}`);
  },

  //Join table
  addCharacter(jutsuId, characterId) {
    return apiClient.post(`/jutsus/${jutsuId}/characters`, { characterId });
  },
  removeCharacter(jutsuId, characterId) {
    return apiClient.delete(`/jutsus/${jutsuId}/characters/${characterId}`);
  },
  setCharacters(jutsuId, characterIds) {
    return apiClient.put(`/jutsus/${jutsuId}/characters`, { characterIds });
  }
};

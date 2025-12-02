import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/missions");
  },
  get(id) {
    return apiClient.get(`/missions/${id}`);
  },
  create(data) {
    return apiClient.post("/missions", data);
  },
  update(id, data) {
    return apiClient.put(`/missions/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/missions/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/missions");
  },
  findByName(name) {
    return apiClient.get(`/missions?name=${name}`);
  },
  findByCommissionedVillage(villageId) {
    return apiClient.get(`/missions/commissioned/${villageId}`);
  },
  addParticipant(missionId, characterId) {
    return apiClient.post(`/missions/${missionId}/participants`, { characterId });
  },
  removeParticipant(missionId, characterId) {
  return apiClient.delete(`/missions/${missionId}/participants/${characterId}`);
}
};

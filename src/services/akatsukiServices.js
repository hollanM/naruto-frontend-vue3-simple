import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/akatsukis");
  },
  get(id) {
    return apiClient.get(`/akatsukis/${id}`);
  },
  create(data) {
    return apiClient.post("/akatsukis", data);
  },
  update(id, data) {
    return apiClient.put(`/akatsukis/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/akatsukis/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/akatsukis");
  },

  // Membership 
  setMembers(akatsukiId, characterIds) {
    return apiClient.put(`/akatsukis/${akatsukiId}/members`, { characterIds });
  },
  addMember(akatsukiId, characterId) {
    return apiClient.post(`/akatsukis/${akatsukiId}/members`, { characterId });
  },
  removeMember(akatsukiId, characterId) {
    return apiClient.delete(`/akatsukis/${akatsukiId}/members/${characterId}`);
  }
};

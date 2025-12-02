import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/akatsukiMembers");
  },
  get(id) {
    return apiClient.get(`/akatsukiMembers/${id}`);
  },
  create(data) {
    return apiClient.post("/akatsukiMembers", data);
  },
  update(id, data) {
    return apiClient.put(`/akatsukiMembers/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/akatsukiMembers/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/akatsukiMembers");
  }
};

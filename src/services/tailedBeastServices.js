import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/tailedBeasts");
  },
  get(id) {
    return apiClient.get(`/tailedBeasts/${id}`);
  },
  create(data) {
    return apiClient.post("/tailedBeasts", data);
  },
  update(id, data) {
    return apiClient.put(`/tailedBeasts/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/tailedBeasts/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/tailedBeasts");
  }
};

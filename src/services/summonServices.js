import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/summons");
  },
  get(id) {
    return apiClient.get(`/summons/${id}`);
  },
  create(data) {
    return apiClient.post("/summons", data);
  },
  update(id, data) {
    return apiClient.put(`/summons/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/summons/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/summons");
  },
  findByName(name) {
    return apiClient.get(`/summons?name=${name}`);
  }
};

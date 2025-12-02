import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/clans");
  },
  get(id) {
    return apiClient.get(`/clans/${id}`);
  },
  create(data) {
    return apiClient.post("/clans", data);
  },
  update(id, data) {
    return apiClient.put(`/clans/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/clans/${id}`);
  },
  deleteAll() {
    return apiClient.delete(`/clans`);
  },
  findByName(name) {
    return apiClient.get(`/clans?name=${name}`);
  },
};

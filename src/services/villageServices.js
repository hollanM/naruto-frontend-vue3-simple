import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/villages");
  },
  get(id) {
    return apiClient.get(`/villages/${id}`);
  },
  create(data) {
    return apiClient.post("/villages", data);
  },
  update(id, data) {
    return apiClient.put(`/villages/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/villages/${id}`);
  },
  deleteAll() {
    return apiClient.delete(`/villages`);
  },
  findByName(name) {
    return apiClient.get(`/villages?name=${name}`);
  },
};

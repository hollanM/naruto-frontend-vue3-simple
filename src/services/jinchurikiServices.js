import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/jinchurikis");
  },
  get(id) {
    return apiClient.get(`/jinchurikis/${id}`);
  },
  create(data) {
    return apiClient.post("/jinchurikis", data);
  },
  update(id, data) {
    return apiClient.put(`/jinchurikis/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/jinchurikis/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/jinchurikis");
  }
};

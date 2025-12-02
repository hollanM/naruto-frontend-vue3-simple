import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/teams");
  },
  get(id) {
    return apiClient.get(`/teams/${id}`);
  },
  create(data) {
    return apiClient.post("/teams", data);
  },
  update(id, data) {
    return apiClient.put(`/teams/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/teams/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/teams");
  },
  findByName(name) {
    return apiClient.get(`/teams?name=${name}`);
  },
};

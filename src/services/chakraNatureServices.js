import apiClient from "./services.js";

export default {
  getAll() {
    return apiClient.get("/chakraNatures");
  },
  get(id) {
    return apiClient.get(`/chakraNatures/${id}`);
  },
  create(data) {
    return apiClient.post("/chakraNatures", data);
  },
  update(id, data) {
    return apiClient.put(`/chakraNatures/${id}`, data);
  },
  delete(id) {
    return apiClient.delete(`/chakraNatures/${id}`);
  },
  deleteAll() {
    return apiClient.delete("/chakraNatures");
  },
  findByNature(nature) {
    return apiClient.get(`/chakraNatures?nature=${nature}`);
  }
};

import api from "./index";

export const fetchMembers = () => api.get("/members");
export const fetchMember = (id) => api.get(`/members/${id}`);
export const createMember = (data) => api.post("/members", data);
export const updateMember = (id, data) => api.put(`/members/${id}`, data);

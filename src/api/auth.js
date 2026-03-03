import api from "./index";

export const login = (credentials) => api.post("/auth/login", credentials);

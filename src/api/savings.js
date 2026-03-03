import api from "./index";

export const fetchSavings = (memberId) =>
  api.get(`/members/${memberId}/savings`);
export const fetchBalance = (memberId) =>
  api.get(`/members/${memberId}/savings/balance`);
export const addSavings = (memberId, data) =>
  api.post(`/members/${memberId}/savings`, data);

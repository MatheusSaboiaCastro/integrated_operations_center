import { api } from "@/services/api";
import { History } from "@/types/history";

export const historyService = {
  getAll: () => api.get<History[]>('/history'),
};
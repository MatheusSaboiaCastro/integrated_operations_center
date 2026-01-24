import { api } from "@/services/api";
import { History } from "@/schemas/history.schema";

export const historyService = {
  getAll: () => api.get<History[]>('/history'),
};
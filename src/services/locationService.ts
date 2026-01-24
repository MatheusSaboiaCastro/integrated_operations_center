import { api } from "@/services/api";
import { Location } from "@/types/location";

export const locationService = {
  getAll: () => api.get<Location[]>('/locations'),
};
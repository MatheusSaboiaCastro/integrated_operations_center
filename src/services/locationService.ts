import { api } from "@/services/api";
import { Location } from "@/schemas/location.schema";

export const locationService = {
  getAll: () => api.get<Location[]>('/locations'),
};
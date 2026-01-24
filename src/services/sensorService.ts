import { api } from "@/services/api";
import { Sensor } from "@/types/sensor";

export const sensorService = {
  getAll: () => api.get<Sensor[]>('/sensors'),
  update: (id: string, data: Sensor) => api.put<Sensor>(`/sensors/${id}`, data),
};
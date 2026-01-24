import { api } from "@/services/api";
import { Sensor } from "@/schemas/sensor.schema";

export const sensorService = {
  getAll: () => api.get<Sensor[]>('/sensors'),
  update: (id: string, data: Sensor) => api.put<Sensor>(`/sensor/${id}`, data),
};
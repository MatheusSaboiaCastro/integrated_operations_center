import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useSensors(locationId?: string) {
    const { sensors, isLoading, error } = useDashboard();
    const sensorList = useMemo(() => {
        if (locationId) {
            return sensors.filter(sensor => sensor.locationId === locationId);
        }else {
            return sensors;
        }
    }, [sensors, locationId]);

    return { sensorList, isLoading, error };
}

export function useSensorsMetrics(locationId?: string) {
    const { sensors, isLoading, error } = useDashboard();

    const metrics = useMemo(() => {
        const filteredSensors = locationId
            ? sensors.filter(sensor => sensor.locationId === locationId)
            : sensors;
        const total = filteredSensors.length;
        const online = filteredSensors.filter(sensor => sensor.status === 'online').length;
        const offline = filteredSensors.filter(sensor => sensor.status === 'offline').length;
        const alert = filteredSensors.filter(sensor => sensor.status === 'alert').length;
        return { total, online, offline, alert };
    }, [sensors, locationId]);

    return { metrics, isLoading, error };
}
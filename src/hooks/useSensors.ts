import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useSensors() {
    const { sensors, isLoading, error, updateSensor } = useDashboard();
    const sensorList = useMemo(() => {
        return sensors;
    }, [sensors]);

    return { sensorList, isLoading, error, updateSensor };
}

export function useSensorsMetrics() {
    const { sensors, isLoading, error } = useDashboard();

    const metrics = useMemo(() => {
        const total = sensors.length;
        const online = sensors.filter(sensor => sensor.status === 'online').length;
        const offline = sensors.filter(sensor => sensor.status === 'offline').length;
        const alert = sensors.filter(sensor => sensor.status === 'alert').length;
        return { total, online, offline, alert };
    }, [sensors]);

    return { metrics, isLoading, error };
}
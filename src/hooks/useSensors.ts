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
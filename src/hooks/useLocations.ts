import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useLocations() {
    const { locations, isLoading, error } = useDashboard();
    const locationList = useMemo(() => {
       
        return locations;
       
    }, [locations]);

    return { locationList, isLoading, error };
}
import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useHistories(locationId?: string) {
    const { history, isLoading, error } = useDashboard();
    const HistoriesList = useMemo(() => {
        if (locationId) {
            return history.filter(h => h.locationId === locationId);
        }else {
            return history;
        }
    }, [history, locationId]);

    return { HistoriesList, isLoading, error };
}
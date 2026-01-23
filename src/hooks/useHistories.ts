import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useHistories(locationId?: string) {
    const { history, isLoading, error } = useDashboard();

    const last7DaysAverage = useMemo(() => {        
        const today = new Date('2026-01-23T23:59:59');
        const sevenDaysAgo = new Date('2026-01-17T00:00:00');

        const last7DaysData = history.filter(h => {
            const historyDate = new Date(h.timestamp);
            const isInRange = historyDate >= sevenDaysAgo && historyDate <= today;
            return isInRange;
        });

        const valuesByDay: { [key: string]: number[] } = {};
        
        last7DaysData.forEach(h => {
            const date = new Date(h.timestamp);
            const dayKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            
            if (!valuesByDay[dayKey]) {
                valuesByDay[dayKey] = [];
            }
            valuesByDay[dayKey].push(h.value);
        });

        const dailyAverages = [];
        for (let i = 6; i >= 0; i--) {
            const currentDay = new Date('2026-01-23');
            currentDay.setDate(23 - i);
            const dayKey = `${currentDay.getFullYear()}-${String(currentDay.getMonth() + 1).padStart(2, '0')}-${String(currentDay.getDate()).padStart(2, '0')}`;
            
            let average = 0;
            if (valuesByDay[dayKey] && valuesByDay[dayKey].length > 0) {
                const sum = valuesByDay[dayKey].reduce((acc, val) => acc + val, 0);
                average = sum / valuesByDay[dayKey].length;
            }
            
            dailyAverages.push({
                date: dayKey,
                average: average,
            });
        }
        
        return dailyAverages;
    }, [history, locationId]);

    return { last7DaysAverage, isLoading, error };
}
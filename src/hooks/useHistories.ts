import { useMemo } from "react";
import { useDashboard } from "@/contexts/dashboardContext";

export function useHistories() {
    const { history, isLoading, error } = useDashboard();

    const last7DaysAverage = useMemo(() => {        
        const valuesByDay: { [key: string]: number[] } = {};
                
        history.forEach(h => {
            const timestamp = typeof h.timestamp === 'string' ? h.timestamp : h.timestamp.toISOString();
            const dayKey = timestamp.split('T')[0];
            
            if (!valuesByDay[dayKey]) {
                valuesByDay[dayKey] = [];
            }
            valuesByDay[dayKey].push(h.value);
        });
        
        const dailyAverages: { date: string; average: number }[] = [];
        
        const today = new Date();
        const dates: string[] = [];
        for (let i = 7; i >= 1; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            dates.push(dateString);
        }
        
        dates.forEach(dayKey => {
            let average = 0;
            if (valuesByDay[dayKey] && valuesByDay[dayKey].length > 0) {
                const sum = valuesByDay[dayKey].reduce((acc, val) => acc + val, 0);
                average = Number((sum / valuesByDay[dayKey].length).toFixed(2));
            }
            
            dailyAverages.push({
                date: dayKey,
                average: average,
            });
        });
        
        return dailyAverages;
    }, [history]);

    return { last7DaysAverage, isLoading, error };
}
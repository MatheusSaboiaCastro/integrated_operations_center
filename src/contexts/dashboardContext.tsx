'use client';

import { Sensor } from '@/types/sensor';
import { Location } from '@/types/location';
import { History } from '@/types/history';
import { sensorService } from '@/services/sensorService';
import { locationService } from '@/services/locationService';
import { historyService } from '@/services/historyService';

import { createContext, useContext, useState, ReactNode, useEffect, useMemo } from 'react';

type DashboardProviderProps = {
    children: ReactNode;
};

type DashboardContextData = {
    locations: Location[];
    sensors: Sensor[];
    history: History[];
    isLoading: boolean;
    error: string | null;
    refreshData: () => Promise<void>;
    selectedLocationId: string;
    setSelectedLocationId: (locationId: string) => void;
    updateSensor: (id: string, data: Sensor) => Promise<void>;
};


export const DashboardContext = createContext<DashboardContextData>({} as DashboardContextData);

export function DashboardProvider({ children }: DashboardProviderProps) {
    const [locations, setLocations] = useState<Location[]>([]);
    const [allSensors, setAllSensors] = useState<Sensor[]>([]);
    const [allHistory, setAllHistory] = useState<History[]>([]);
    const [selectedLocationId, setSelectedLocationId] = useState<string>('todos');

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const sensors = useMemo(() => {
        if (selectedLocationId === 'todos') {
            return allSensors;
        }
        return allSensors.filter(sensor => sensor.locationId === selectedLocationId);
    }, [allSensors, selectedLocationId]);

    const history = useMemo(() => {
        if (selectedLocationId === 'todos') {
            return allHistory;
        }
        return allHistory.filter(history => history.locationId === selectedLocationId);
    }, [allHistory, selectedLocationId]);

    const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const [locationsData, sensorsData, historyData] = await Promise.all([
                locationService.getAll(),
                sensorService.getAll(),
                historyService.getAll(),
            ]);

            setLocations(locationsData);
            setAllSensors(sensorsData);
            setAllHistory(historyData);

        } catch (err) {
            setError('Failed to fetch data');
        } finally {
            setIsLoading(false);   
        }
    };

    const updateSensor = async (id: string, data: Sensor) => {
        try {
            const updatedSensor = await sensorService.update(id, data);
            setAllSensors(prev => prev.map(sensor => sensor.id === id ? updatedSensor : sensor));
        } catch (err) {
            setError('Failed to update sensor');
            throw err;
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return(
        <DashboardContext.Provider value={{ 
            locations, 
            sensors, 
            history, 
            isLoading, 
            error, 
            refreshData: fetchData,
            selectedLocationId,
            setSelectedLocationId,
            updateSensor
        }}>
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const context = useContext(DashboardContext);
    if (!context) {
        throw new Error('useDashboard must be used within a DashboardProvider');
    }
    return context;
}

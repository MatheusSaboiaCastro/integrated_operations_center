export enum SensorType {
    Temperature = 'temperature'
}

export enum SensorStatus {
    Online = 'online',
    Offline = 'offline',
    Alert = 'alert',
}

export type Sensor = {
    id: string;
    type: SensorType;
    locationId: string;
    status: SensorStatus;
    unit: string;
    installedDate: Date;
    description?: string;
};
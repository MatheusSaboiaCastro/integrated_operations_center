const API_BASE_URL = 'http://localhost:3001';

export const api = {
    async get<T>(endpoint: string): Promise<T> {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error(`Failed to fetch ${endpoint}: ${response.statusText}`);
        return response.json() as Promise<T>;
    },

    async put<T>(endpoint: string, data: any): Promise<T> {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(`Failed to put ${endpoint}: ${response.statusText}`);
        return response.json() as Promise<T>;
    }
};
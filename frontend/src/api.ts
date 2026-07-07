import axios from 'axios';
import type { ShortURL } from './types.ts';

const API_BASE = 'http://localhost:8000/api';

export const getShortURLs = async (): Promise<ShortURL[]> => {
    const response = await axios.get<ShortURL[]>(`${API_BASE}/urls/`);
    return response.data;
}

export const createShortURL = async (originalUrl: string): Promise<ShortURL> => {
    const response = await axios.post<ShortURL>(`${API_BASE}/urls/`, {
        original_url: originalUrl,
    });
    return response.data;
}
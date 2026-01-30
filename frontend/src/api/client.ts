import axios from 'axios';

// In production, this would be an environment variable
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
    baseURL: `${API_URL}/api/v1`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Note {
    id: string;
    title: string;
    content: string;
    summary?: string;
    created_at: string;
    updated_at: string;
}

export interface NoteCreate {
    title: string;
    content: string;
}

export interface NoteSummaryResponse {
    summary: string;
}

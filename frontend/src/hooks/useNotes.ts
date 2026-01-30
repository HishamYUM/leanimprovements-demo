import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, type Note, type NoteCreate, type NoteSummaryResponse } from '../api/client';

export const useNotes = (limit = 10, offset = 0) => {
    return useQuery({
        queryKey: ['notes', limit, offset],
        queryFn: async () => {
            const { data } = await apiClient.get<Note[]>('/notes', {
                params: { limit, offset },
            });
            return data;
        },
    });
};

export const useNote = (id: string) => {
    return useQuery({
        queryKey: ['note', id],
        queryFn: async () => {
            const { data } = await apiClient.get<Note>(`/notes/${id}`);
            return data;
        },
        enabled: !!id,
    });
};

export const useCreateNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newNote: NoteCreate) => {
            const { data } = await apiClient.post<Note>('/notes', newNote);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
    });
};

export const useSummarizeNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const { data } = await apiClient.post<NoteSummaryResponse>(`/notes/${id}/summarize`);
            return data;
        },
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: ['note', id] });
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
    });
};

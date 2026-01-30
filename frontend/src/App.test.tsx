import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

// Mock the API hooks to avoid network calls
vi.mock('./hooks/useNotes', () => ({
    useNotes: () => ({
        data: [],
        isLoading: false,
        error: null,
    }),
    useCreateNote: () => ({
        mutate: vi.fn(),
        isPending: false,
    }),
    useNote: () => ({
        data: null,
        isLoading: false
    }),
    useSummarizeNote: () => ({
        mutate: vi.fn()
    })
}));

describe('App', () => {
    it('renders header', () => {
        render(<App />);
        expect(screen.getByText('AI Notes')).toBeInTheDocument();
    });
});

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Loader2, ArrowRight } from 'lucide-react';
import { useNotes, useCreateNote } from '../hooks/useNotes';

export default function Home() {
    const { data: notes, isLoading, error } = useNotes();
    const createNoteMutation = useCreateNote();
    const [isCreating, setIsCreating] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const filteredNotes = notes?.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content) return;

        createNoteMutation.mutate({ title, content }, {
            onSuccess: () => {
                setIsCreating(false);
                setTitle('');
                setContent('');
            }
        });
    };

    if (isLoading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-indigo-600" /></div>;
    if (error) return <div className="text-red-500 p-4">Error loading notes.</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Your Notes</h2>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={searchTerm}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
                    />
                    <button
                        onClick={() => setIsCreating(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition whitespace-nowrap"
                    >
                        <Plus size={18} /> New Note
                    </button>
                </div>
            </div>

            {isCreating && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-top-4">
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                placeholder="Meeting notes..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Content</label>
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows={4}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                placeholder="Discussion points..."
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setIsCreating(false)}
                                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={createNoteMutation.isPending}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm flex items-center gap-2"
                            >
                                {createNoteMutation.isPending && <Loader2 size={14} className="animate-spin" />}
                                Save Note
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredNotes?.map((note) => (
                    <Link
                        key={note.id}
                        to={`/notes/${note.id}`}
                        className="group block p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition duration-200"
                    >
                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-indigo-600 truncate">{note.title}</h3>
                        <p className="mt-2 text-gray-500 text-sm line-clamp-3">{note.summary || note.content}</p>
                        <div className="mt-4 flex items-center text-xs text-gray-400">
                            {new Date(note.created_at).toLocaleDateString()}
                            <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500" />
                        </div>
                        {note.summary && (
                            <span className="mt-2 inline-block px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full">
                                Summarized
                            </span>
                        )}
                    </Link>
                ))}
                {filteredNotes?.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-400">
                        {searchTerm ? 'No matching notes found.' : 'No notes yet. Create one to get started.'}
                    </div>
                )}
            </div>
        </div>
    );
}

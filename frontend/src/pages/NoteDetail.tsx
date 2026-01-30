import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Loader2, Calendar } from 'lucide-react';
import { useNote, useSummarizeNote } from '../hooks/useNotes';

export default function NoteDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data: note, isLoading, error } = useNote(id!);
    const summarizeMutation = useSummarizeNote();

    if (isLoading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-indigo-600" /></div>;
    if (error || !note) return <div className="text-red-500 p-4">Note not found.</div>;

    const handleSummarize = () => {
        if (id) {
            summarizeMutation.mutate(id);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <button
                onClick={() => navigate('/')}
                className="flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
                <ArrowLeft size={16} className="mr-1" /> Back to Notes
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50">
                    <div className="flex justify-between items-start mb-4">
                        <h1 className="text-3xl font-bold text-gray-900">{note.title}</h1>
                        <div className="flex items-center text-sm text-gray-400">
                            <Calendar size={14} className="mr-1" />
                            {new Date(note.created_at).toLocaleDateString()}
                        </div>
                    </div>
                </div>

                <div className="p-8 prose prose-indigo max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
                    {note.content}
                </div>

                <div className="bg-gray-50 p-6 border-t border-gray-100 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">AI Summary</h3>
                    {!note.summary && (
                        <button
                            onClick={handleSummarize}
                            disabled={summarizeMutation.isPending}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm transition-all shadow-sm hover:shadow"
                        >
                            {summarizeMutation.isPending ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                            Generate Summary
                        </button>
                    )}
                </div>

                {note.summary && (
                    <div className="px-8 pb-8 pt-2 bg-gray-50">
                        <div className="p-4 bg-white rounded-lg border border-indigo-100 shadow-sm text-gray-700 italic">
                            {note.summary}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

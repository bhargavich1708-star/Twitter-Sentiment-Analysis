import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SentimentResult from '../components/SentimentResult';
import { RefreshCw, Trash2 } from 'lucide-react';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:8000/history');
            setHistory(res.data);
        } catch (error) {
            console.error("Failed to fetch history");
        } finally {
            setLoading(false);
        }
    };

    const clearHistory = async () => {
        if (!window.confirm("Are you sure you want to clear all analysis history?")) return;

        try {
            await axios.delete('http://localhost:8000/clear');
            setHistory([]);
        } catch (error) {
            console.error("Failed to clear history");
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-center mb-8 border-b border-classic-border dark:border-dark-border pb-6 transition-colors">
                <div>
                    <h2 className="text-3xl font-bold font-serif text-ink-black dark:text-starlight">Analysis History</h2>
                    <p className="text-ink-light dark:text-moonlight mt-1">Archive of all processed sentiment data.</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={clearHistory}
                        title="Clear All History"
                        className="p-3 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-none transition-colors border border-classic-border dark:border-dark-border shadow-sm text-ink-light dark:text-moonlight hover:text-red-600 dark:hover:text-red-400"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                    <button
                        onClick={fetchHistory}
                        title="Refresh"
                        className="p-3 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-none transition-colors border border-classic-border dark:border-dark-border shadow-sm text-ink-light dark:text-moonlight hover:text-brand-primary dark:hover:text-brand-primary-dark"
                    >
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            {loading && history.length === 0 ? (
                <div className="text-center py-20 text-ink-light dark:text-moonlight font-serif italic">Loading archives...</div>
            ) : history.length === 0 ? (
                <div className="text-center py-20 text-ink-light dark:text-moonlight font-serif">
                    No history found. Start analyzing tweets!
                </div>
            ) : (
                <SentimentResult results={history} />
            )}
        </div>
    );
};

export default HistoryPage;

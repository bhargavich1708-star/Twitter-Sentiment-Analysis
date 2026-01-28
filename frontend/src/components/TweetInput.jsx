import React, { useState, useEffect } from 'react';
import { Send, Upload, Loader2, FileText, Image as ImageIcon } from 'lucide-react';

const TweetInput = ({ onAnalyze, onUpload, loading }) => {
    const [text, setText] = useState('');
    const [tab, setTab] = useState('text'); // 'text', 'csv', or 'image'

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAnalyze(text);
            setText('');
        }
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            onUpload(file, type);
        }
    };

    // Handle global paste event for images
    useEffect(() => {
        const handlePaste = (e) => {
            if (tab !== 'image') return;

            const items = e.clipboardData.items;
            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1) {
                    const file = items[i].getAsFile();
                    if (file) {
                        onUpload(file, 'image');
                    }
                    break;
                }
            }
        };

        window.addEventListener('paste', handlePaste);
        return () => window.removeEventListener('paste', handlePaste);
    }, [tab, onUpload]);

    return (
        <div className="glass-card mb-8">
            <div className="flex space-x-8 mb-8 border-b border-classic-border dark:border-dark-border pb-1">
                <button
                    onClick={() => setTab('text')}
                    className={`pb-3 px-2 font-medium transition-all text-sm uppercase tracking-widest ${tab === 'text' ? 'text-brand-primary dark:text-brand-primary-dark border-b-2 border-brand-primary dark:border-brand-primary-dark' : 'text-ink-light dark:text-moonlight hover:text-ink-black dark:hover:text-starlight'}`}
                >
                    Tweet Text
                </button>
                <button
                    onClick={() => setTab('csv')}
                    className={`pb-3 px-2 font-medium transition-all text-sm uppercase tracking-widest ${tab === 'csv' ? 'text-brand-primary dark:text-brand-primary-dark border-b-2 border-brand-primary dark:border-brand-primary-dark' : 'text-ink-light dark:text-moonlight hover:text-ink-black dark:hover:text-starlight'}`}
                >
                    Bulk CSV
                </button>
                <button
                    onClick={() => setTab('image')}
                    className={`pb-3 px-2 font-medium transition-all text-sm uppercase tracking-widest ${tab === 'image' ? 'text-brand-primary dark:text-brand-primary-dark border-b-2 border-brand-primary dark:border-brand-primary-dark' : 'text-ink-light dark:text-moonlight hover:text-ink-black dark:hover:text-starlight'}`}
                >
                    Screenshot
                </button>
            </div>

            {tab === 'text' && (
                <form onSubmit={handleSubmit} className="relative">
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type your text here for analysis..."
                        className="input-field min-h-[160px] resize-none"
                    />
                    <div className="flex justify-end mt-4">
                        <button
                            type="submit"
                            disabled={loading || !text.trim()}
                            className="btn-primary flex items-center space-x-2"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                            <span>Run Analysis</span>
                        </button>
                    </div>
                </form>
            )}

            {tab === 'csv' && (
                <div className="flex flex-col items-center justify-center border border-dashed border-classic-border dark:border-dark-border py-16 hover:bg-paper dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900">
                    <input
                        type="file"
                        accept=".csv"
                        onChange={(e) => handleFileChange(e, 'csv')}
                        className="hidden"
                        id="csv-upload"
                        disabled={loading}
                    />
                    <label htmlFor="csv-upload" className="cursor-pointer flex flex-col items-center">
                        {loading ? (
                            <Loader2 className="w-10 h-10 text-brand-primary dark:text-brand-primary-dark animate-spin mb-4" />
                        ) : (
                            <div className="p-4 bg-paper dark:bg-slate-800 rounded-full mb-4">
                                <FileText className="w-8 h-8 text-brand-primary dark:text-brand-primary-dark" />
                            </div>
                        )}
                        <p className="text-lg font-serif font-bold text-ink-black dark:text-starlight">
                            {loading ? 'Processing Dataset...' : 'Upload CSV File'}
                        </p>
                        <p className="text-sm text-ink-light dark:text-moonlight mt-2 font-sans">
                            Drag and drop or click to browse
                        </p>
                    </label>
                </div>
            )}

            {tab === 'image' && (
                <div className="flex flex-col items-center justify-center border border-dashed border-classic-border dark:border-dark-border py-16 hover:bg-paper dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900 group">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'image')}
                        className="hidden"
                        id="image-upload"
                        disabled={loading}
                    />
                    <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                        {loading ? (
                            <Loader2 className="w-10 h-10 text-brand-primary dark:text-brand-primary-dark animate-spin mb-4" />
                        ) : (
                            <div className="p-4 bg-paper dark:bg-slate-800 rounded-full mb-4 group-hover:bg-white dark:group-hover:bg-slate-700 border border-transparent group-hover:border-classic-border dark:group-hover:border-dark-border transition-all">
                                <ImageIcon className="w-8 h-8 text-brand-primary dark:text-brand-primary-dark" />
                            </div>
                        )}
                        <p className="text-lg font-serif font-bold text-ink-black dark:text-starlight">
                            {loading ? 'Scanning Text...' : 'Upload Screenshot'}
                        </p>
                        <p className="text-sm text-ink-light dark:text-moonlight mt-2 font-sans text-center">
                            Click to browse or <strong className="text-brand-primary dark:text-brand-primary-dark">Paste (Ctrl+V)</strong> directly<br />
                            <span className="text-xs opacity-70">Supports PNG, JPG, JPEG</span>
                        </p>
                    </label>
                </div>
            )}
        </div>
    );
};

export default TweetInput;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SentimentResult = ({ results, variant = 'full' }) => {
    if (!results || results.length === 0) return null;

    // For 'preview' variant (e.g. Dashboard), we might limit. 
    // For 'full' (History/Topic), we show all in scrollable.
    const displayResults = variant === 'preview' ? results.slice(0, 3) : results;

    return (
        <div className={`space-y-4 ${variant === 'full' ? 'max-h-[800px] overflow-y-auto pr-2 custom-scrollbar' : ''}`}>
            <AnimatePresence>
                {displayResults.map((res, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="glass-card !p-6 border-l-4 mb-4 transition-all hover:shadow-lg"
                        style={{
                            borderLeftColor: res.sentiment === 'Positive' ? '#27ae60' :
                                res.sentiment === 'Negative' ? '#c0392b' : '#7f8c8d'
                        }}
                    >
                        {/* Header: User Info & Sentiment Badge */}
                        <div className="flex justify-between items-start mb-4 border-b border-classic-border dark:border-dark-border pb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center">
                                    <span className="font-serif font-bold text-gray-500 dark:text-gray-400 text-sm">
                                        {idx % 2 === 0 ? 'A' : 'T'}
                                    </span>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-ink-black dark:text-starlight">
                                        {res.created_at ? 'Topic Simulation' : 'Anonymous User'}
                                    </div>
                                    <div className="text-xs text-ink-light dark:text-moonlight font-mono mt-0.5">
                                        {res.created_at ? new Date(res.created_at).toLocaleString() : 'Just now'}
                                        <span className="mx-2">•</span>
                                        <span className="uppercase tracking-wider opacity-70">Emotion: {res.emotion}</span>
                                    </div>
                                </div>
                            </div>

                            <span className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest border ${res.sentiment === 'Positive' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' :
                                    res.sentiment === 'Negative' ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800' :
                                        'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700'
                                }`}>
                                {res.sentiment} <span className="opacity-60 ml-1">({res.confidence.toFixed(2)})</span>
                            </span>
                        </div>

                        {/* Tweet Text content with Highlights */}
                        <p className="text-xl font-serif text-ink-black dark:text-starlight leading-relaxed">
                            {res.original_text.split(' ').map((word, i) => {
                                const highlight = res.highlights.find(h => h.word === word || word.includes(h.word));
                                if (highlight) {
                                    const color = highlight.sentiment === 'positive' ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 decoration-green-300 dark:decoration-green-600' : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 decoration-red-300 dark:decoration-red-600';
                                    return <span key={i} className={`${color} font-medium px-1 underline decoration-2 underline-offset-2 rounded-sm mx-0.5`}>{word}</span>;
                                }
                                return <span key={i} className="mx-1">{word}</span>;
                            })}
                        </p>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default SentimentResult;

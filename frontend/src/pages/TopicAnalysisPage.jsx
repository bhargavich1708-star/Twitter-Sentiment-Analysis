import React, { useState } from 'react';
import axios from 'axios';
import { Search, Loader2, TrendingUp, AlertCircle } from 'lucide-react';
import SummaryCards from '../components/SummaryCards';
import DashboardChart from '../components/Dashboard';
import SentimentResult from '../components/SentimentResult';

const TopicAnalysisPage = () => {
    const [topic, setTopic] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setLoading(true);
        setError(null);
        setResults(null);

        try {
            const res = await axios.post('http://localhost:8000/analyze-topic', {
                topic: topic,
                limit: 50 // Fetch 50 simulated tweets
            });

            // Calculate aggregates locally for immediate display
            const data = res.data;
            const total = data.length;

            const sentiment_counts = data.reduce((acc, curr) => {
                acc[curr.sentiment] = (acc[curr.sentiment] || 0) + 1;
                return acc;
            }, {});

            const sentiment_percentages = {
                Positive: ((sentiment_counts.Positive || 0) / total) * 100,
                Negative: ((sentiment_counts.Negative || 0) / total) * 100,
                Neutral: ((sentiment_counts.Neutral || 0) / total) * 100
            };

            const trends = data.reduce((acc, curr) => {
                acc[curr.emotion] = (acc[curr.emotion] || 0) + 1;
                return acc;
            }, {});

            setResults({
                raw: data,
                summary: {
                    total_tweets: total,
                    sentiment_counts,
                    sentiment_percentages,
                    trends
                }
            });

        } catch (err) {
            setError("Failed to analyze topic. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-6xl mx-auto space-y-8">
            <div className="text-center mb-10 border-b border-classic-border dark:border-dark-border pb-10 transition-colors">
                <h2 className="text-4xl font-bold font-serif mb-4 text-ink-black dark:text-starlight tracking-tight">
                    Topic Trends
                </h2>
                <p className="text-ink-light dark:text-moonlight text-xl font-serif italic">
                    "See what the world is saying about..."
                </p>
            </div>

            {/* Search Input */}
            <div className="max-w-2xl mx-auto">
                <form onSubmit={handleSearch} className="relative group">
                    <input
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Enter a keyword e.g. 'iPhone 16', 'Super Bowl', 'Bitcoin'..."
                        className="input-field pl-12 pr-32 text-2xl h-16 shadow-lg border-2 border-transparent focus:border-brand-primary dark:focus:border-brand-primary-dark rounded-none"
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                    <button
                        type="submit"
                        disabled={loading || !topic.trim()}
                        className="absolute right-2 top-2 bottom-2 btn-primary py-0 px-6 flex items-center"
                    >
                        {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Analyze</span>}
                    </button>

                    <div className="absolute -bottom-8 left-0 text-xs text-ink-light dark:text-moonlight opacity-70 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Using Simulation Engine (No API Key Required)</span>
                    </div>
                </form>
            </div>

            {/* Results */}
            {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 text-center">
                    {error}
                </div>
            )}

            {results && (
                <div className="space-y-12 animate-slide-up mt-16">
                    {/* Summary Cards */}
                    <SummaryCards data={results.summary} />

                    {/* Visualizations */}
                    <div className="glass-card">
                        <div className="flex items-center justify-between mb-8 border-b border-classic-border dark:border-dark-border pb-4 transition-colors">
                            <h3 className="text-2xl font-bold font-serif text-ink-black dark:text-starlight">Sentiment Landscape: "{topic}"</h3>
                            <div className="flex items-center gap-2 text-brand-primary dark:text-brand-primary-dark">
                                <TrendingUp className="w-5 h-5" />
                                <span className="font-bold text-sm tracking-widest uppercase">Real-time Trend</span>
                            </div>
                        </div>
                        <DashboardChart data={results.summary} />
                    </div>

                    {/* Sample Tweets List */}
                    <div className="mt-12">
                        <h3 className="text-xl font-bold font-serif mb-6 text-ink-black dark:text-starlight text-center">
                            Latest Mentions & Analysis
                        </h3>
                        {/* Use shared SentimentResult component with 'full' variant */}
                        <SentimentResult results={results.raw} variant="full" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default TopicAnalysisPage;

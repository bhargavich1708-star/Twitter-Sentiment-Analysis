import React, { useState } from 'react';
import axios from 'axios';
import TweetInput from '../components/TweetInput';
import SentimentResult from '../components/SentimentResult';

const AnalysisPage = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async (text) => {
        setLoading(true);
        try {
            const res = await axios.post(`http://localhost:8000/analyze`, { text });
            setResults(prev => [...res.data, ...prev]);
        } catch (error) {
            alert("Analysis failed. Backend might be busy.");
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (file, type) => {
        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);
        const endpoint = type === 'image' ? '/upload-image' : '/upload-csv';

        try {
            const res = await axios.post(`http://localhost:8000${endpoint}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResults(prev => [...res.data, ...prev]);
        } catch (error) {
            alert(`Upload failed. ${type === 'image' ? 'Image processing error' : 'CSV error'}.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto space-y-12">
            <div className="text-center mb-10 border-b border-classic-border dark:border-dark-border pb-10 transition-colors">
                <h2 className="text-5xl font-bold font-serif mb-4 text-ink-black dark:text-starlight tracking-tight">
                    Analyze Sentiment
                </h2>
                <p className="text-ink-light dark:text-moonlight text-xl font-serif italic">
                    "Reveal the hidden emotions behind every word."
                </p>
                <div className="flex justify-center gap-4 mt-6 text-sm font-bold tracking-widest uppercase text-ink-light dark:text-moonlight">
                    <span>Tweets</span> • <span>CSV Datasets</span> • <span>Screenshots</span>
                </div>
            </div>

            <TweetInput
                onAnalyze={handleAnalyze}
                onUpload={handleUpload}
                loading={loading}
            />

            {results.length > 0 && (
                <div className="mt-16 border-t border-classic-border dark:border-dark-border pt-10 transition-colors">
                    <h3 className="text-2xl font-serif font-bold mb-8 text-ink-black dark:text-starlight text-center">Analysis Report</h3>
                    <SentimentResult results={results} />
                </div>
            )}
        </div>
    );
};

export default AnalysisPage;

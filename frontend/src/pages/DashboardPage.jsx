import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SummaryCards from '../components/SummaryCards.jsx';
import DashboardChart from '../components/Dashboard.jsx'; // Renamed import to avoid visual conflict

const DashboardPage = () => {
    const [summary, setSummary] = useState({
        total_tweets: 0,
        sentiment_counts: {},
        sentiment_percentages: {},
        trends: {}
    });

    const fetchSummary = async () => {
        try {
            const res = await axios.get('http://localhost:8000/summary');
            setSummary(res.data);
        } catch (error) {
            console.error("Error fetching summary:", error);
        }
    };

    useEffect(() => {
        fetchSummary();
    }, []);

    return (
        <div className="animate-fade-in space-y-12">
            <div className="border-b border-classic-border dark:border-dark-border pb-6 transition-colors">
                <h2 className="text-4xl font-bold font-serif mb-3 text-ink-black dark:text-starlight">Executive Overview</h2>
                <p className="text-ink-light dark:text-moonlight font-sans text-lg">Real-time public sentiment monitoring dashboard.</p>
            </div>

            <SummaryCards data={summary} />

            <div className="glass-card">
                <div className="flex items-center justify-between mb-8 border-b border-classic-border dark:border-dark-border pb-4 transition-colors">
                    <h3 className="text-2xl font-bold font-serif text-ink-black dark:text-starlight">Detailed Analytics</h3>
                    <span className="text-xs font-bold uppercase tracking-widest text-ink-light dark:text-moonlight border border-classic-border dark:border-dark-border px-3 py-1">Live Data</span>
                </div>
                <DashboardChart data={summary} />
            </div>
        </div>
    );
};

export default DashboardPage;

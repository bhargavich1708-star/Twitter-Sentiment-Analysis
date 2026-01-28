import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const COLORS = {
    Positive: '#27ae60',
    Negative: '#c0392b',
    Neutral: '#7f8c8d'
};

const EMOTION_COLORS = {
    joy: '#f39c12',
    anger: '#c0392b',
    fear: '#8e44ad',
    sadness: '#2980b9',
    neutral: '#95a5a6'
}

const Dashboard = ({ data }) => {
    const { sentiment_counts, trends } = data;
    const { theme } = useTheme();

    const isDark = theme === 'dark';

    const pieData = Object.entries(sentiment_counts).map(([name, value]) => ({ name, value }));
    const barData = Object.entries(trends).map(([name, value]) => ({ name, value }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
            {/* Sentiment Distribution */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4"
            >
                <h3 className="text-lg font-bold font-serif mb-6 text-center text-ink-black dark:text-starlight">Sentiment Balance</h3>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={80}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="none"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: isDark ? '#1e293b' : '#fff',
                                    borderColor: isDark ? '#334155' : '#e2e2e2',
                                    borderRadius: '0px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                                itemStyle={{ color: isDark ? '#f8fafc' : '#1a1a1a', fontFamily: 'serif' }}
                            />
                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Emotion Trends */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 border-l border-classic-border dark:border-dark-border"
            >
                <h3 className="text-lg font-bold font-serif mb-6 text-center text-ink-black dark:text-starlight">Emotional Spectrum</h3>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#334155" : "#f0f0f0"} horizontal={true} vertical={false} />
                            <XAxis type="number" stroke={isDark ? "#94a3b8" : "#9ca3af"} fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis dataKey="name" type="category" stroke={isDark ? "#94a3b8" : "#4b5563"} fontSize={12} tickLine={false} axisLine={false} width={80} />
                            <Tooltip
                                cursor={{ fill: isDark ? '#334155' : '#f9fafb', opacity: 0.2 }}
                                contentStyle={{
                                    backgroundColor: isDark ? '#1e293b' : '#fff',
                                    borderColor: isDark ? '#334155' : '#e2e2e2',
                                    borderRadius: '0px'
                                }}
                                itemStyle={{ color: isDark ? '#f8fafc' : '#1a1a1a', fontFamily: 'serif' }}
                            />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                {barData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={EMOTION_COLORS[entry.name] || '#cbd5e1'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </div>
    );
};

export default Dashboard;

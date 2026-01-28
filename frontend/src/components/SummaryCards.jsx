import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';

const Card = ({ title, value, icon: Icon, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="glass-card flex items-center justify-between group cursor-default"
    >
        <div>
            <p className="text-ink-light dark:text-moonlight text-xs font-bold uppercase tracking-widest mb-2">{title}</p>
            <h3 className="text-4xl font-serif font-bold text-ink-black dark:text-starlight">{value}</h3>
        </div>
        <div className={`p-4 rounded-none ${color} bg-opacity-10 dark:bg-opacity-20 group-hover:bg-opacity-20 dark:group-hover:bg-opacity-30 transition-all`}>
            <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
        </div>
    </motion.div>
);

const SummaryCards = ({ data }) => {
    const { total_tweets, sentiment_percentages } = data;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card
                title="Total Analysed"
                value={total_tweets}
                icon={MessageSquare}
                color="bg-brand-primary dark:bg-brand-primary-dark"
                delay={0}
            />
            <Card
                title="Positive"
                value={`${sentiment_percentages.Positive?.toFixed(1) || 0}%`}
                icon={ThumbsUp}
                color="bg-sentiment-pos"
                delay={0.1}
            />
            <Card
                title="Negative"
                value={`${sentiment_percentages.Negative?.toFixed(1) || 0}%`}
                icon={ThumbsDown}
                color="bg-sentiment-neg"
                delay={0.2}
            />
            <Card
                title="Neutral"
                value={`${sentiment_percentages.Neutral?.toFixed(1) || 0}%`}
                icon={Minus}
                color="bg-sentiment-neu"
                delay={0.3}
            />
        </div>
    );
};

export default SummaryCards;

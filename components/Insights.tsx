import React from 'react';

interface InsightsProps {
    insights: string;
    isLoading: boolean;
    error: string | null;
}

const Insights: React.FC<InsightsProps> = ({ insights, isLoading, error }) => {
    if (isLoading) {
        return (
            <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-slate-700 rounded w-1/3"></div>
                <div className="h-4 bg-slate-700 rounded w-full"></div>
                <div className="h-4 bg-slate-700 rounded w-2/3"></div>
                <div className="h-4 bg-slate-700 rounded w-full"></div>
            </div>
        );
    }

    if (error) {
        return <p className="text-red-400">{error}</p>;
    }

    if (!insights) {
        return <p className="text-slate-400">Click the button below to generate personalized insights based on your scores.</p>;
    }

    const formattedInsights = insights
      .replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>') // Bold
      .replace(/(\*|_)(.*?)\1/g, '<em>$2</em>') // Italic
      .replace(/### (.*?)\n/g, '<h3 class="text-lg font-semibold text-sky-300 mt-4 mb-2">$1</h3>')
      .replace(/## (.*?)\n/g, '<h2 class="text-xl font-bold text-sky-200 mt-6 mb-3">$1</h2>')
      .replace(/# (.*?)\n/g, '<h1 class="text-2xl font-extrabold text-white mt-8 mb-4">$1</h1>')
      .replace(/\n/g, '<br />');

    return (
      <div 
        className="prose prose-invert prose-p:text-slate-300 prose-strong:text-slate-100"
        dangerouslySetInnerHTML={{ __html: formattedInsights }}
      />
    );
};

export default Insights;

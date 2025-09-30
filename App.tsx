import React, { useState, useMemo, useCallback } from 'react';
import { Category, CategoryKey } from './types';
import { INITIAL_CATEGORIES, INITIAL_SCORES } from './constants';
import ScoreSlider from './components/ScoreSlider';
import RadarChartComponent from './components/RadarChartComponent';
import Insights from './components/Insights';
import CustomizeCategoriesModal from './components/CustomizeCategoriesModal';
import { getLifeWheelInsights } from './services/geminiService';

const App: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [scores, setScores] = useState<Record<CategoryKey, number>>(INITIAL_SCORES);
  const [insights, setInsights] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScoreChange = useCallback((key: CategoryKey, value: number) => {
    setScores(prevScores => ({ ...prevScores, [key]: value }));
  }, []);

  const handleSaveCategories = useCallback((newCategories: Category[]) => {
    setCategories(newCategories);
    setScores(prevScores => {
      const newScores = { ...prevScores };
      newCategories.forEach(cat => {
        if (!(cat.key in newScores)) {
          newScores[cat.key] = 5; // Default score for new categories
        }
      });
      // Optional: Clean up scores for deleted categories if that feature is added
      // Object.keys(newScores).forEach(key => {
      //   if (!newCategories.some(cat => cat.key === key)) {
      //     delete newScores[key];
      //   }
      // });
      return newScores;
    });
    setIsModalOpen(false);
  }, []);

  const handleGetInsights = async () => {
    setIsLoading(true);
    setError(null);
    setInsights('');
    try {
      const result = await getLifeWheelInsights(scores, categories);
      setInsights(result);
    } catch (err) {
      setError('Failed to get insights. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const chartData = useMemo(() => {
    return categories.map(category => ({
      subject: category.label,
      score: scores[category.key] || 5,
      fullMark: 10,
    }));
  }, [scores, categories]);

  const categoryGroups = useMemo(() => {
    return categories.reduce((acc, category) => {
      const groupName = category.group || 'Uncategorized';
      if (!acc[groupName]) {
        acc[groupName] = [];
      }
      acc[groupName].push(category);
      return acc;
    }, {} as Record<string, Category[]>);
  }, [categories]);

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-emerald-400">
              Wheel of Life Insights
            </h1>
            <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">
              Rate your satisfaction in each area of your life from 1 to 10 to visualize your current balance and get AI-powered advice for growth.
            </p>
          </header>

          <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-200">Rate Your Life Areas</h2>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="px-3 py-1 text-sm font-semibold text-sky-300 bg-sky-900/50 border border-sky-800 rounded-md hover:bg-sky-900 transition-colors"
                >
                  Customize
                </button>
              </div>
              <div className="space-y-6">
                {Object.entries(categoryGroups).map(([groupName, groupCategories]) => (
                  <div key={groupName}>
                    <h3 className="text-xl font-semibold mb-3 text-sky-300">{groupName}</h3>
                    <div className="space-y-5">
                      {groupCategories.map(category => (
                        <ScoreSlider
                          key={category.key}
                          category={category}
                          value={scores[category.key] || 5}
                          onChange={(e) => handleScoreChange(category.key, parseInt(e.target.value, 10))}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-8">
              <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700 flex-grow flex flex-col items-center justify-center min-h-[400px]">
                  <h2 className="text-2xl font-bold mb-4 text-slate-200 text-center">Your Life Balance</h2>
                  <RadarChartComponent data={chartData} />
              </div>
              
              <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
                  <h2 className="text-2xl font-bold mb-4 text-slate-200">AI-Powered Growth Plan</h2>
                  <Insights insights={insights} isLoading={isLoading} error={error} />
                  <button
                      onClick={handleGetInsights}
                      disabled={isLoading}
                      className="mt-4 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-slate-900 disabled:bg-sky-800 disabled:cursor-not-allowed transition-all duration-200"
                  >
                      {isLoading ? (
                          <>
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Generating...
                          </>
                      ) : 'Generate My Insights'}
                  </button>
              </div>
            </div>
          </main>
        </div>
      </div>
      <CustomizeCategoriesModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCategories}
        initialCategories={categories}
      />
    </>
  );
};

export default App;
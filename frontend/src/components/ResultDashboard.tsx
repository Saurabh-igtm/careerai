import React, { useState } from 'react';
import { Award, BookOpen, ChevronRight, RefreshCw } from 'lucide-react';

export interface Prediction {
  career: string;
  description: string;
  matchPercentage: number;
  roadmap: string[];
}

interface ResultDashboardProps {
  predictions: Prediction[];
  onReset: () => void;
}

const ResultDashboard: React.FC<ResultDashboardProps> = ({ predictions, onReset }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!predictions || predictions.length === 0) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">No predictions available</h2>
        <p className="text-slate-600 text-lg mb-8">We could not generate career matches from your responses. Please retake the quiz.</p>
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center space-x-2 px-8 py-4 border-2 border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Retake Quiz</span>
        </button>
      </div>
    );
  }

  const selectedMatch = predictions[selectedIndex] ?? predictions[0];

  return (
    <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Your Career Analysis Results</h2>
        <p className="text-slate-600 text-lg">Based on our AI evaluation, here are your top career matches.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Selected Match Detailed */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="w-8 h-8 text-indigo-200" />
                <span className="text-indigo-100 font-bold tracking-widest uppercase text-sm">
                  {selectedIndex === 0 ? 'Top Recommendation' : 'Selected Career Path'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{selectedMatch.career}</h1>
              <p className="text-indigo-50 text-xl leading-relaxed max-w-2xl mb-8">
                {selectedMatch.description}
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 inline-flex items-center">
                  <span className="text-3xl font-black mr-2">{selectedMatch.matchPercentage}%</span>
                  <span className="text-indigo-100 font-medium leading-tight">Match<br/>Score</span>
                </div>
              </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-indigo-400/20 rounded-full blur-2xl" />
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <div className="flex items-center space-x-2 mb-8">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              <h3 className="text-2xl font-bold text-slate-900">Recommended Career Roadmap</h3>
            </div>
            <div className="space-y-6">
              {selectedMatch.roadmap.map((step, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold mr-4">
                    {idx + 1}
                  </div>
                  <div className="pt-2">
                    <p className="text-slate-800 font-semibold text-lg">{step}</p>
                    <div className="mt-2 flex items-center text-indigo-500 text-sm font-bold cursor-pointer hover:underline">
                      Explore resources <ChevronRight className="ml-1 w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Alternative Matches */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">Alternative Paths</h3>
          {predictions.map((match, idx) => {
            if (idx === selectedIndex) return null;
            return (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-slate-900">{match.career}</h4>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold">
                    {match.matchPercentage}% Match
                  </span>
                </div>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{match.description}</p>
                <button
                  onClick={() => setSelectedIndex(idx)}
                  className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  View Detailed Roadmap
                </button>
              </div>
            );
          })}

          <div className="mt-8 pt-8 border-t border-slate-100">
            <button 
              onClick={onReset}
              className="w-full flex items-center justify-center space-x-2 py-4 border-2 border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDashboard;

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

interface QuizProps {
  onPredict: (scores: Record<string, number>) => void;
}

const steps = [
  {
    title: "Technical Skills",
    description: "Rate your proficiency in these technical areas (1-10)",
    fields: [
      { id: "logic", label: "Logical Reasoning", icon: "🧠" },
      { id: "coding", label: "Programming & Coding", icon: "💻" },
      { id: "math", label: "Mathematics & Stats", icon: "➗" }
    ]
  },
  {
    title: "Creative & Design",
    description: "How much do you enjoy these creative activities? (1-10)",
    fields: [
      { id: "design", label: "Visual Design", icon: "🎨" },
      { id: "creativity", label: "Creative Thinking", icon: "💡" },
      { id: "writing", label: "Content Writing", icon: "✍️" }
    ]
  },
  {
    title: "Soft Skills & Management",
    description: "Rate your professional soft skills (1-10)",
    fields: [
      { id: "leadership", label: "Leadership & Direction", icon: "👑" },
      { id: "communication", label: "Public Speaking & Communication", icon: "🗣️" },
      { id: "strategy", label: "Strategic Planning", icon: "📊" }
    ]
  },
  {
    title: "Interests & Traits",
    description: "Rate these additional traits (1-10)",
    fields: [
      { id: "empathy", label: "Empathy & User Understanding", icon: "🤝" },
      { id: "analysis", label: "Data Analysis", icon: "📈" },
      { id: "trends", label: "Following Trends", icon: "🔥" },
      { id: "problem_solving", label: "Problem Solving", icon: "🧩" }
    ]
  }
];

const Quiz: React.FC<QuizProps> = ({ onPredict }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    logic: 5, coding: 5, math: 5, design: 5, creativity: 5, writing: 5,
    leadership: 5, communication: 5, strategy: 5, empathy: 5, analysis: 5,
    trends: 5, problem_solving: 5
  });

  const handleScoreChange = (id: string, value: number) => {
    setScores(prev => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onPredict(scores);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="h-2 bg-slate-100 w-full">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="p-8 md:p-12">
          <div className="mb-8">
            <span className="text-indigo-600 font-bold text-sm uppercase tracking-wider">Step {currentStep + 1} of {steps.length}</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">{steps[currentStep].title}</h2>
            <p className="text-slate-500 mt-2">{steps[currentStep].description}</p>
          </div>

          <div className="space-y-8">
            {steps[currentStep].fields.map(field => (
              <div key={field.id} className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-lg font-semibold text-slate-800 flex items-center">
                    <span className="mr-2 text-2xl">{field.icon}</span> {field.label}
                  </label>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg font-bold text-lg">
                    {scores[field.id]}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={scores[field.id]}
                  onChange={(e) => handleScoreChange(field.id, parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-slate-400 font-medium uppercase tracking-tighter">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-12 pt-8 border-t border-slate-50">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center px-6 py-3 rounded-xl font-bold transition-all ${
                currentStep === 0 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="mr-2 w-5 h-5" /> Previous
            </button>
            <button
              onClick={handleNext}
              className="flex items-center px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              {currentStep === steps.length - 1 ? (
                <>Predict Career <CheckCircle className="ml-2 w-5 h-5" /></>
              ) : (
                <>Next Step <ArrowRight className="ml-2 w-5 h-5" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;

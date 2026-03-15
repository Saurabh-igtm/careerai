import React from 'react';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Discover Your <span className="text-indigo-600">Perfect Career</span> <br /> 
            Powered by AI
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10">
            Take our data-driven quiz and let our advanced rule-based engine predict your ideal career path. Get personalized roadmaps and industry insights in minutes.
          </p>
          <button 
            onClick={onStart}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full text-lg font-bold hover:bg-indigo-700 transition-all flex items-center mx-auto shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            {
              icon: <Zap className="w-8 h-8 text-amber-500" />,
              title: "Instant Prediction",
              description: "Get immediate results based on your skills, interests, and personality traits."
            },
            {
              icon: <Sparkles className="w-8 h-8 text-indigo-500" />,
              title: "AI Analysis",
              description: "Our proprietary algorithm analyzes multiple data points to find your best match."
            },
            {
              icon: <Target className="w-8 h-8 text-emerald-500" />,
              title: "Clear Roadmap",
              description: "Receive a step-by-step guide on how to transition into your predicted career."
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-100 transition-colors">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

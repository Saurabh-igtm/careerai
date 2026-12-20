import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Quiz from './components/Quiz';
import ResultDashboard, { type Prediction } from './components/ResultDashboard';
import { Loader2 } from 'lucide-react';

type View = 'home' | 'quiz' | 'result';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [view, setView] = useState<View>('home');
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  const handleStartQuiz = () => {
    setView('quiz');
  };

  const handlePredict = async (scores: Record<string, number>) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scores })
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data?.predictions)) {
        throw new Error('Invalid prediction response format');
      }
      setPredictions(data.predictions);
      setView('result');
    } catch (error) {
      console.error("Prediction failed:", error);
      alert("Something went wrong with the prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setView('home');
    setPredictions([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      
      <main>
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
            <p className="text-xl font-medium text-slate-600">AI is analyzing your profile...</p>
          </div>
        ) : (
          <>
            {view === 'home' && <Home onStart={handleStartQuiz} />}
            {view === 'quiz' && <Quiz onPredict={handlePredict} />}
            {view === 'result' && <ResultDashboard predictions={predictions} onReset={handleReset} />}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 font-medium">© 2026 CareerPath AI. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Terms of Service</a>
            <a href="https://github.com/Saurabh-igtm/careerai" className="text-slate-400 hover:text-indigo-600 transition-colors">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

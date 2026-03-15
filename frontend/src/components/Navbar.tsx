import React from 'react';
import { BrainCircuit } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-bold text-slate-900">CareerPath AI</span>
          </div>
          <div className="flex space-x-8">
            <a href="#" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Home</a>
            <a href="#" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">About</a>
            <a href="#" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


import React, { useState } from 'react';
import Header from './components/Header';
import Explanation from './components/Explanation';
import Simulation from './components/Simulation';
import Practice from './components/Practice';
import CodeView from './components/CodeView';
import Complexity from './components/Complexity';
import Pseudocode from './components/Pseudocode';
import Quiz from './components/Quiz';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.EXPLANATION);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.EXPLANATION:
        return <Explanation />;
      case Tab.PSEUDOCODE:
        return <Pseudocode />;
      case Tab.SIMULATION:
        return <Simulation />;
      case Tab.PRACTICE:
        return <Practice />;
      case Tab.QUIZ:
        return <Quiz />;
      case Tab.CODE:
        return <CodeView />;
      case Tab.COMPLEXITY:
        return <Complexity />;
      default:
        return <Explanation />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-900 font-bold mb-2">ARGEM</p>
          <p className="text-slate-500 text-sm">Araştırma Geliştirme Eğitim ve Uygulama Okulu</p>
          <p className="text-slate-400 text-xs mt-4">© 2024 - Eğitim Amaçlı Tasarlanmıştır.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

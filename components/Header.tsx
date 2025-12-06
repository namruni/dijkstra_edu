
import React from 'react';
import { Tab } from '../types';

interface HeaderProps {
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: Tab.EXPLANATION, label: 'Ana Sayfa & Teori' },
        { id: Tab.PSEUDOCODE, label: 'Sözde Kod' },
        { id: Tab.SIMULATION, label: 'Simülasyon' },
        { id: Tab.PRACTICE, label: 'Uygulama' },
        { id: Tab.QUIZ, label: 'Sınav Modu' },
        { id: Tab.CODE, label: 'Kodlama' },
        { id: Tab.COMPLEXITY, label: 'Analiz' },
    ];

    return (
        <div className="flex flex-col w-full shadow-lg z-50">
            {/* 1. Büyük Banner Alanı (Etkili Zemin Rengi) */}
            <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white py-10 px-4 border-b-4 border-argem-accent">
                <div className="max-w-7xl mx-auto text-center space-y-5">
                    {/* Üst Satır: ARGEM (Büyük) */}
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200 drop-shadow-sm text-center">
                        ARGEM
                    </h1>
                    
                    {/* Okulun Tam Adı (Büyük Harf ve Ortalanmış) */}
                    <div className="flex flex-col items-center justify-center gap-2">
                         <div className="h-1.5 w-32 bg-argem-accent rounded-full mb-3 shadow-lg shadow-amber-500/50"></div>
                         <h2 className="text-xl md:text-3xl font-bold uppercase tracking-widest leading-relaxed text-blue-50 text-center">
                            ARAŞTIRMA GELİŞTİRME EĞİTİM VE UYGULAMA OKULU
                         </h2>
                         <span className="text-blue-300 font-bold tracking-[0.3em] text-sm md:text-lg opacity-80 text-center">
                             ÜSKÜDAR
                         </span>
                    </div>
                </div>
            </div>

            {/* 2. Navigasyon Alanı (Beyaz Zemin) */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex flex-wrap justify-center gap-2 py-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => onTabChange(tab.id)}
                                className={`px-4 py-2 text-xs md:text-sm font-bold rounded-lg transition-all duration-200 border-2 ${
                                    activeTab === tab.id
                                    ? 'bg-argem-blue text-white border-argem-blue shadow-md transform scale-105'
                                    : 'bg-slate-50 text-slate-600 border-slate-100 hover:border-argem-light hover:text-argem-blue hover:bg-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default Header;

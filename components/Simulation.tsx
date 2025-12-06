import React, { useState, useEffect, useMemo } from 'react';
import GraphViz from './GraphViz';
import { INITIAL_GRAPH, generateDijkstraSteps } from '../utils/dijkstra';
import { AlgorithmState } from '../types';

const Simulation: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo(() => generateDijkstraSteps(INITIAL_GRAPH, 'A', 'F'), []);
  const currentState = steps[stepIndex];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setStepIndex(prev => {
          if (prev < steps.length - 1) return prev + 1;
          setIsPlaying(false);
          return prev;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  return (
    <div className="flex flex-col xl:flex-row gap-8 h-full">
      {/* Left Panel: Visualization */}
      <div className="flex-1 min-w-0">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 h-full flex flex-col">
           <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <h3 className="text-xl font-bold text-slate-800">Görsel Simülasyon</h3>
              <div className="flex flex-wrap justify-center gap-3 text-xs font-medium">
                 <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-white border-2 border-slate-300"></span> Bekliyor</div>
                 <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-500 shadow-sm"></span> İşlenen</div>
                 <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm"></span> Komşu</div>
                 <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm"></span> Sonuç Yol</div>
              </div>
           </div>
           
           <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 p-4">
               <GraphViz data={INITIAL_GRAPH} state={currentState} />
           </div>
        </div>
      </div>

      {/* Right Panel: Controls & Details */}
      <div className="xl:w-[400px] flex flex-col gap-6 shrink-0">
        
        {/* Controls */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">Kontrol Paneli</h3>
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-mono font-bold">
                ADIM: {stepIndex + 1}/{steps.length}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mb-4">
            <button 
              onClick={() => setStepIndex(0)} 
              disabled={isPlaying}
              className="py-2.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 disabled:opacity-50 font-bold text-sm transition-colors"
            >
              Başa Dön
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)} 
              className={`py-2.5 rounded-lg font-bold text-white shadow-md transition-all transform active:scale-95 text-sm ${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-argem-blue hover:bg-blue-700'}`}
            >
              {isPlaying ? 'Durdur' : 'Otomatik Oynat'}
            </button>
            <button 
              onClick={() => setStepIndex(Math.min(steps.length - 1, stepIndex + 1))} 
              disabled={isPlaying || stepIndex === steps.length - 1}
              className="py-2.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 disabled:opacity-50 font-bold text-sm transition-colors"
            >
              Sonraki
            </button>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">Anlık İşlem</h4>
            <div className="p-4 bg-blue-50/50 border-l-4 border-blue-500 rounded-r-lg text-slate-700 text-sm leading-relaxed">
              {currentState.stepDescription}
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex-1 overflow-hidden flex flex-col min-h-[300px]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Mesafe Tablosu</h3>
          <div className="overflow-auto flex-1 custom-scrollbar">
             <table className="w-full text-sm text-left border-collapse">
               <thead className="bg-slate-50 text-slate-500 text-xs uppercase sticky top-0">
                 <tr>
                   <th className="p-3 font-bold rounded-tl-lg">Düğüm</th>
                   <th className="p-3 font-bold">En Kısa Mesafe</th>
                   <th className="p-3 font-bold rounded-tr-lg">Önceki</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {INITIAL_GRAPH.nodes.map(node => {
                    const isActive = currentState.currentNode === node.id;
                    const isNeighbor = currentState.currentNeighbor === node.id;
                    return (
                   <tr key={node.id} className={`transition-colors duration-300 ${isActive ? "bg-amber-50" : isNeighbor ? "bg-blue-50" : "hover:bg-slate-50"}`}>
                     <td className="p-3 font-bold text-slate-700 flex items-center gap-2">
                        {node.id} 
                        {isActive && <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"/>}
                     </td>
                     <td className="p-3 font-mono font-medium text-argem-blue">
                       {currentState.distances[node.id] === Infinity ? '∞' : currentState.distances[node.id]}
                     </td>
                     <td className="p-3 text-slate-500">
                       {currentState.previous[node.id] || '-'}
                     </td>
                   </tr>
                 )})}
               </tbody>
             </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
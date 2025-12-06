import React, { useState, useEffect } from 'react';
import GraphViz from './GraphViz';
import { INITIAL_GRAPH } from '../utils/dijkstra';
import { AlgorithmState, GraphData, Link } from '../types';

const Practice: React.FC = () => {
  // Local state to track the user's progress through the algorithm
  const [visited, setVisited] = useState<string[]>([]);
  const [distances, setDistances] = useState<Record<string, number>>({});
  const [previous, setPrevious] = useState<Record<string, string | null>>({});
  const [currentNode, setCurrentNode] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  
  // UI State
  const [userMessage, setUserMessage] = useState<string>("Algoritmayı başlatmak için başlangıç düğümü olan 'A' yı seçin.");
  const [status, setStatus] = useState<'neutral' | 'success' | 'error'>('neutral');

  // Initialize
  useEffect(() => {
    resetPractice();
  }, []);

  const resetPractice = () => {
    const initDist: Record<string, number> = {};
    const initPrev: Record<string, string | null> = {};
    INITIAL_GRAPH.nodes.forEach(n => {
      initDist[n.id] = n.id === 'A' ? 0 : Infinity;
      initPrev[n.id] = null;
    });
    setDistances(initDist);
    setPrevious(initPrev);
    setVisited([]);
    setCurrentNode(null);
    setFinished(false);
    setUserMessage("Algoritmayı başlatmak için başlangıç düğümü olan 'A' yı seçin. (Mesafe: 0)");
    setStatus('neutral');
  };

  // Helper: Find the correct next node (mathematically)
  const getCorrectNextNode = (): string | null => {
    let minNode = null;
    let minDist = Infinity;

    INITIAL_GRAPH.nodes.forEach(node => {
      if (!visited.includes(node.id)) {
        if (distances[node.id] < minDist) {
          minDist = distances[node.id];
          minNode = node.id;
        }
      }
    });
    
    // If all remaining nodes are Infinity and we haven't visited them, 
    // technically the algorithm stops or picks any. For this graph, we expect connectivity.
    if (minDist === Infinity && minNode === null) return null;
    
    return minNode;
  };

  const handleNodeClick = (clickedNodeId: string) => {
    if (finished) return;

    const correctNode = getCorrectNextNode();

    if (!correctNode) {
       setFinished(true);
       setUserMessage("Gezilecek ulaşılabilir düğüm kalmadı. Tebrikler!");
       setStatus('success');
       return;
    }

    if (clickedNodeId === correctNode) {
      // Correct Move
      setStatus('success');
      setUserMessage(`Doğru! '${clickedNodeId}' şu an en küçük mesafeye (${distances[clickedNodeId]}) sahip.`);
      
      // Process the node (Relaxation logic)
      const newDistances = { ...distances };
      const newPrevious = { ...previous };
      const newVisited = [...visited, clickedNodeId];
      
      // Find neighbors
      const neighbors: { id: string; weight: number }[] = [];
      INITIAL_GRAPH.links.forEach(link => {
        if (link.source === clickedNodeId) neighbors.push({ id: link.target, weight: link.weight });
        if (link.target === clickedNodeId) neighbors.push({ id: link.source, weight: link.weight });
      });

      let updateMsg = "";

      neighbors.forEach(neighbor => {
        if (!newVisited.includes(neighbor.id)) {
          const newDist = newDistances[clickedNodeId] + neighbor.weight;
          if (newDist < newDistances[neighbor.id]) {
            newDistances[neighbor.id] = newDist;
            newPrevious[neighbor.id] = clickedNodeId;
            updateMsg = " Komşuların mesafeleri güncellendi.";
          }
        }
      });

      setDistances(newDistances);
      setPrevious(newPrevious);
      setVisited(newVisited);
      setCurrentNode(clickedNodeId);

      // Check if finished (Target F reached or no nodes left)
      if (clickedNodeId === 'F') {
         setFinished(true);
         setStatus('success');
         setUserMessage(`Tebrikler! Hedef F'ye en kısa yoldan (${newDistances['F']} birim) ulaştınız.`);
      } else {
         setTimeout(() => {
            setStatus('neutral');
            setUserMessage(`'${clickedNodeId}' işlendi.${updateMsg} Şimdi sıradaki en yakın düğümü seçin.`);
         }, 1500);
      }

    } else {
      // Wrong Move
      setStatus('error');
      
      if (visited.includes(clickedNodeId)) {
        setUserMessage(`Hata: '${clickedNodeId}' düğümü zaten ziyaret edildi (Gri renkli). İşlenmemiş bir düğüm seçmelisin.`);
      } else {
        const clickedDist = distances[clickedNodeId];
        const correctDist = distances[correctNode];
        setUserMessage(`Yanlış seçim. Seçtiğin '${clickedNodeId}' düğümünün mesafesi: ${clickedDist === Infinity ? '∞' : clickedDist}. Fakat daha yakın bir düğüm var (Mesafe: ${correctDist}).`);
      }
    }
  };

  // Convert local state to AlgorithmState for visualizer
  const displayState: AlgorithmState = {
    distances: distances,
    visited: visited,
    currentNode: currentNode,
    currentNeighbor: null,
    path: finished && currentNode === 'F' ? reconstructPath(previous, 'F') : [],
    previous: previous,
    log: "",
    stepDescription: "",
    queue: []
  };

  function reconstructPath(prev: Record<string, string | null>, end: string): string[] {
    const path = [];
    let curr: string | null = end;
    while (curr) {
        path.unshift(curr);
        curr = prev[curr];
    }
    return path;
  }

  return (
    <div className="flex flex-col items-center gap-8 max-w-5xl mx-auto pb-12">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-black text-slate-800">Sıra Sende!</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Dijkstra'nın beyni gibi düşün: Ziyaret edilmemiş düğümler arasından <b>her zaman en küçük mesafeye sahip olanı</b> seçmelisin.
        </p>
      </div>

      {/* Status Bar */}
      <div className={`w-full max-w-4xl p-6 rounded-2xl border-l-8 shadow-sm transition-all duration-300 flex flex-col md:flex-row justify-between items-center gap-4 ${
        status === 'neutral' ? 'bg-blue-50 border-blue-500 text-blue-900' :
        status === 'success' ? 'bg-emerald-50 border-emerald-500 text-emerald-900' :
        'bg-red-50 border-red-500 text-red-900'
      }`}>
        <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left flex-1 justify-center md:justify-start">
             <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-2xl font-bold ${
                 status === 'neutral' ? 'bg-blue-200 text-blue-700' :
                 status === 'success' ? 'bg-emerald-200 text-emerald-700' :
                 'bg-red-200 text-red-700'
             }`}>
                 {status === 'neutral' ? '?' : status === 'success' ? '✓' : '!'}
             </div>
             <span className="font-semibold text-lg">{userMessage}</span>
        </div>
        {finished && (
            <button 
                onClick={resetPractice}
                className="px-6 py-2 bg-white border border-slate-200 shadow-sm rounded-lg hover:bg-slate-50 font-bold text-sm text-slate-700 transition-colors shrink-0"
            >
                Tekrar Dene
            </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full">
        {/* Graph Area */}
        <div className="relative flex-1 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-visible p-4 min-h-[400px]">
            <GraphViz data={INITIAL_GRAPH} state={displayState} />
            
            {/* Interactive Click Layer */}
            <div className="absolute inset-0 z-10 w-full h-full">
            <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
                {INITIAL_GRAPH.nodes.map(node => (
                    <circle 
                        key={node.id}
                        cx={node.x}
                        cy={node.y}
                        r={40}
                        fill="transparent"
                        className="cursor-pointer hover:stroke-[4px] hover:stroke-argem-accent/40 transition-all outline-none"
                        onClick={() => handleNodeClick(node.id)}
                    >
                        <title>{visited.includes(node.id) ? "Ziyaret Edildi" : `Seç: ${node.id}`}</title>
                    </circle>
                ))}
            </svg>
            </div>
        </div>

        {/* Current Distances Panel */}
        <div className="lg:w-64 bg-slate-800 text-slate-200 rounded-2xl p-6 shadow-lg h-fit">
            <h3 className="text-white font-bold text-lg mb-4 border-b border-slate-700 pb-2">Anlık Mesafeler</h3>
            <ul className="space-y-3">
                {INITIAL_GRAPH.nodes.map(node => (
                    <li key={node.id} className="flex justify-between items-center">
                        <span className={`font-mono font-bold ${currentNode === node.id ? 'text-argem-accent' : 'text-slate-400'}`}>
                            {node.id}:
                        </span>
                        <span className={`font-mono ${distances[node.id] === Infinity ? 'text-slate-500' : 'text-emerald-400 font-bold'}`}>
                             {distances[node.id] === Infinity ? '∞' : distances[node.id]}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Practice;
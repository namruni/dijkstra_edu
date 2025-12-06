import React from 'react';

const Pseudocode: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4 mb-8">
        <h2 className="text-3xl font-black text-slate-800">Sözde Kod (Pseudocode)</h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Algoritmanın mantığını herhangi bir programlama diline bağlı kalmadan adım adım anlayalım.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        
        {/* Code Block */}
        <div className="lg:col-span-3 bg-[#1e1e1e] rounded-2xl p-6 shadow-2xl text-slate-300 font-mono text-sm overflow-hidden">
          <div className="flex gap-2 mb-4 border-b border-slate-700 pb-4">
             <div className="w-3 h-3 rounded-full bg-red-500"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
             <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          
          <div className="space-y-1">
            <div className="text-gray-500">// 1. Başlangıç Ayarları</div>
            <div className="pl-0"><span className="text-purple-400">function</span> <span className="text-blue-400">Dijkstra</span>(Graph, source):</div>
            <div className="pl-4 text-white">dist[source] ← 0</div>
            <div className="pl-4 text-white">Q ← Tüm düğümleri içeren liste</div>
            <br/>
            <div className="pl-4"><span className="text-purple-400">for each</span> vertex v <span className="text-purple-400">in</span> Graph:</div>
            <div className="pl-8 text-white"><span className="text-purple-400">if</span> v ≠ source:</div>
            <div className="pl-12 text-white">dist[v] ← ∞</div>
            <div className="pl-12 text-white">prev[v] ← <span className="text-orange-400">null</span></div>
            <br/>
            <div className="text-gray-500">// 2. Ana Döngü</div>
            <div className="pl-4"><span className="text-purple-400">while</span> Q <span className="text-purple-400">is not</span> empty:</div>
            <div className="pl-8 text-green-400">// En küçük mesafeli düğümü seç</div>
            <div className="pl-8 text-white">u ← Q.extract_min()</div>
            <br/>
            <div className="pl-8"><span className="text-purple-400">for each</span> neighbor v <span className="text-purple-400">of</span> u:</div>
            <div className="pl-12 text-white">alt ← dist[u] + length(u, v)</div>
            <br/>
            <div className="text-gray-500 pl-12">// 3. Relaxation (Gevşetme)</div>
            <div className="pl-12"><span className="text-purple-400">if</span> alt &lt; dist[v]:</div>
            <div className="pl-16 text-white">dist[v] ← alt</div>
            <div className="pl-16 text-white">prev[v] ← u</div>
            <br/>
            <div className="pl-0"><span className="text-purple-400">return</span> dist, prev</div>
          </div>
        </div>

        {/* Explanations */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">1. Hazırlık Aşaması</h3>
                <p className="text-sm text-slate-600">
                    Henüz hiçbir yeri gezmediğimiz için başlangıç noktası hariç her yere uzaklığımız "sonsuz"dur. 
                    Elimizde gezilecek yerler listesi (Q) var.
                </p>
            </div>

            <div className="bg-white p-5 rounded-xl border-l-4 border-green-500 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">2. En Yakını Seç</h3>
                <p className="text-sm text-slate-600">
                    Listeden (Q) bize o an en yakın olan düğümü (u) seçeriz. İlk adımda bu başlangıç noktasıdır.
                    Bu düğüm artık "işleniyor" durumundadır.
                </p>
            </div>

            <div className="bg-white p-5 rounded-xl border-l-4 border-orange-500 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">3. Gevşetme (Relaxation)</h3>
                <p className="text-sm text-slate-600">
                    Seçtiğimiz düğüm üzerinden komşulara gitmek, bildiğimiz eski yoldan daha mı kısa?
                    <br/>
                    <code className="bg-slate-100 px-1 rounded text-orange-600 text-xs">Yeni Yol {'<'} Eski Yol</code>
                    <br/>
                    Evet ise, mesafeyi güncelle ve "bu komşuya gelmek için en iyi yol u'dan geçmektir" diye not al.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Pseudocode;
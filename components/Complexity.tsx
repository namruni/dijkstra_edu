import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Sırasız Dizi (Array)', time: 100, label: 'O(V²)' },
  { name: 'Binary Heap', time: 20, label: 'O(E log V)' },
];

const Complexity: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
       <div className="text-center space-y-4">
            <h2 className="text-3xl font-black text-slate-800">Karmaşıklık Analizi (Big O)</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Algoritmanın performansını "Kod Satırlarını" matematiksel işlemlerle çarparak hesaplarız.
            </p>
       </div>

       {/* Detailed Logic Breakdown */}
       <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Left: Mathematical Derivation */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="bg-argem-blue text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">1</span>
                    Nasıl Hesaplanır?
                </h3>
                
                <div className="space-y-8">
                    <div className="relative pl-6 border-l-4 border-purple-400">
                        <h4 className="font-bold text-purple-700 text-lg">Adım 1: Döngü (Tüm Düğümler)</h4>
                        <p className="text-slate-600 text-sm mb-2">Her düğüm (V) kuyruktan bir kez çıkarılmalıdır.</p>
                        <div className="font-mono bg-slate-100 p-3 rounded text-sm text-slate-800">
                            İşlem Sayısı = <span className="font-bold text-purple-600">V</span> (Düğüm Sayısı)
                        </div>
                    </div>

                    <div className="relative pl-6 border-l-4 border-amber-400">
                        <h4 className="font-bold text-amber-700 text-lg">Adım 2: En Küçüğü Bulma (Extract Min)</h4>
                        <p className="text-slate-600 text-sm mb-2">
                            Min-Heap yapısında en küçüğü bulup çıkarmak <code>log V</code> maliyetindedir.
                        </p>
                        <div className="font-mono bg-slate-100 p-3 rounded text-sm text-slate-800">
                            Maliyet = <span className="font-bold text-amber-600">log V</span>
                        </div>
                    </div>

                    <div className="relative pl-6 border-l-4 border-emerald-400">
                        <h4 className="font-bold text-emerald-700 text-lg">Adım 3: Kenar Güncelleme (Relaxation)</h4>
                        <p className="text-slate-600 text-sm mb-2">
                            Toplamda E kadar kenar vardır. Her kenar için Heap içinde güncelleme yaparız.
                        </p>
                        <div className="font-mono bg-slate-100 p-3 rounded text-sm text-slate-800">
                            Maliyet = <span className="font-bold text-emerald-600">E * log V</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                    <p className="text-slate-500 font-bold text-sm uppercase mb-2">Toplam Formül</p>
                    <div className="font-mono text-xl md:text-2xl text-slate-800 bg-slate-50 p-4 rounded-xl border border-slate-200">
                        O( <span className="text-purple-600">V</span> * <span className="text-amber-600">log V</span> + <span className="text-emerald-600">E * log V</span> )
                        <br/>
                        <span className="text-argem-blue font-black mt-2 block">= O((V + E) log V)</span>
                    </div>
                </div>
            </div>

            {/* Right: Visual Analogy & Chart */}
            <div className="space-y-8">
                {/* Analogy Cards */}
                <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold mb-4 text-emerald-300">Neden "Heap" Kullanıyoruz?</h3>
                        <p className="text-slate-300 leading-relaxed mb-6">
                            Imagine bir sınıf dolusu öğrenci (Dizi). En kısa öğrenciyi bulmak için herkese tek tek bakmalısın (O(V)).
                            <br/><br/>
                            Ama öğrenciler boy sırasına göre piramit şeklinde dizilseydi (Heap), en kısa öğrenci en tepede olurdu! Onu bulmak anlık, sırayı düzeltmek ise çok hızlı (O(log V)) olurdu.
                        </p>
                    </div>
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"></div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 h-80">
                     <h4 className="font-bold text-slate-700 mb-4 text-center">Performans Karşılaştırması</h4>
                     <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={140} tick={{fontSize: 12, fontWeight: 'bold'}} />
                            <Tooltip 
                                cursor={{fill: 'transparent'}} 
                                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                            />
                            <Bar dataKey="time" fill="#3b82f6" radius={[0, 6, 6, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
       </div>

       {/* Comparison Table */}
       <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
           <div className="p-6 bg-slate-50 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-800">Veri Yapısına Göre Farklar</h3>
           </div>
           <table className="w-full text-left">
               <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                   <tr>
                       <th className="p-4">Kullanılan Yapı</th>
                       <th className="p-4">En Küçüğü Bulma</th>
                       <th className="p-4">Toplam Karmaşıklık</th>
                       <th className="p-4">Ne Zaman Kullanmalı?</th>
                   </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                   <tr className="hover:bg-slate-50">
                       <td className="p-4 font-bold text-red-600">Dizi (Array)</td>
                       <td className="p-4 font-mono">O(V)</td>
                       <td className="p-4 font-mono font-bold">O(V²)</td>
                       <td className="p-4 text-xs">Düğüm sayısı az, kenar sayısı çoksa (Yoğun Graf).</td>
                   </tr>
                   <tr className="hover:bg-slate-50 bg-blue-50/30">
                       <td className="p-4 font-bold text-emerald-600">Binary Heap</td>
                       <td className="p-4 font-mono">O(log V)</td>
                       <td className="p-4 font-mono font-bold text-argem-blue">O(E log V)</td>
                       <td className="p-4 text-xs">Standart kullanım. Genellikle en iyisidir.</td>
                   </tr>
                   <tr className="hover:bg-slate-50">
                       <td className="p-4 font-bold text-purple-600">Fibonacci Heap</td>
                       <td className="p-4 font-mono">O(1)</td>
                       <td className="p-4 font-mono font-bold">O(E + V log V)</td>
                       <td className="p-4 text-xs">Teorik olarak en hızlısı ama kodlaması çok karmaşıktır.</td>
                   </tr>
               </tbody>
           </table>
       </div>
    </div>
  );
};

export default Complexity;
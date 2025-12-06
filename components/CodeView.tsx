import React, { useState } from 'react';

const PYTHON_CODE = `import heapq

def dijkstra(graph, start):
    # 1. Başlatma (Initialization)
    # Tüm mesafeleri sonsuz yap, başlangıcı 0 yap.
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    
    # Priority Queue (Öncelik Kuyruğu) oluştur.
    # Python'daki heapq modülü 'min-heap' kullanır.
    # Kuyrukta (mesafe, düğüm) ikilileri tutulur.
    pq = [(0, start)]
    
    # Yolu geri takip etmek için sözlük
    previous_nodes = {node: None for node in graph}
    
    while pq:
        # 2. Seçim (Selection)
        # En küçük mesafeli düğümü kuyruktan çek.
        # Bu işlem O(log V) sürer.
        current_distance, current_node = heapq.heappop(pq)
        
        # Eğer kuyruktan çıkan mesafe, bildiğimizden büyükse (eski veriyse) atla.
        if current_distance > distances[current_node]:
            continue
        
        # 3. Komşuları Gezme
        for neighbor, weight in graph[current_node].items():
            distance = current_distance + weight
            
            # 4. Gevşetme (Relaxation)
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                previous_nodes[neighbor] = current_node
                # Kuyruğa yeni mesafeyi ekle
                heapq.heappush(pq, (distance, neighbor))
                
    return distances, previous_nodes`;

const C_CODE = `#include <stdio.h>
#include <limits.h>
#include <stdbool.h>

#define V 6 // Düğüm Sayısı

// En küçük mesafeli, henüz ziyaret edilmemiş düğümü bulan yardımcı fonksiyon
// Bu lineer arama O(V) sürer.
int minDistance(int dist[], bool sptSet[]) {
    int min = INT_MAX, min_index;
    for (int v = 0; v < V; v++)
        if (sptSet[v] == false && dist[v] <= min)
            min = dist[v], min_index = v;
    return min_index;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V];     // Çıktı: En kısa mesafeler
    bool sptSet[V];  // Ziyaret edilenler kümesi (Shortest Path Tree Set)

    // Başlatma: Tüm mesafeler sonsuz, küme boş
    for (int i = 0; i < V; i++)
        dist[i] = INT_MAX, sptSet[i] = false;

    dist[src] = 0;

    // Tüm düğümler için döngü
    for (int count = 0; count < V - 1; count++) {
        // Ziyaret edilmemişlerden en yakını seç
        int u = minDistance(dist, sptSet);
        
        // Seçilen düğümü ziyaret edildi işaretle
        sptSet[u] = true;

        // Komşuları güncelle (Relaxation)
        for (int v = 0; v < V; v++)
            // 1. v ziyaret edilmemiş mi?
            // 2. u ile v arasında kenar var mı?
            // 3. u'nun mesafesi sonsuz değil mi?
            // 4. Yeni yol daha mı kısa?
            if (!sptSet[v] && graph[u][v] && dist[u] != INT_MAX
                && dist[u] + graph[u][v] < dist[v])
                dist[v] = dist[u] + graph[u][v];
    }
    
    // Sonuçları yazdır...
}`;

const CodeView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'python' | 'c'>('python');

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-2">
         <h2 className="text-3xl font-black text-slate-800">Uygulama Kodları</h2>
         <p className="text-slate-600">Algoritmanın endüstri standardı Python ve klasik C implementasyonu.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button 
            onClick={() => setActiveTab('python')}
            className={`flex-1 py-4 font-bold text-sm transition-colors uppercase tracking-wider ${activeTab === 'python' ? 'bg-white text-argem-blue border-b-2 border-argem-blue' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
          >
            Python (Modern & Okunabilir)
          </button>
          <button 
            onClick={() => setActiveTab('c')}
            className={`flex-1 py-4 font-bold text-sm transition-colors uppercase tracking-wider ${activeTab === 'c' ? 'bg-white text-argem-blue border-b-2 border-argem-blue' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
          >
            C Dili (Performans & Klasik)
          </button>
        </div>
        
        <div className="p-6 bg-[#1e1e1e] text-blue-100 overflow-auto font-mono text-sm leading-6 max-h-[600px] custom-scrollbar">
          <pre>
            {activeTab === 'python' && PYTHON_CODE}
            {activeTab === 'c' && C_CODE}
          </pre>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-argem-blue p-6 rounded-r-xl">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Önemli Farklar</h3>
        <p className="text-slate-700">
            <strong>Python:</strong> <code>heapq</code> kütüphanesi sayesinde "Min-Heap" veri yapısı kullanılır. Bu sayede en küçük elemanı bulmak çok hızlıdır (logaritmik zaman).
            <br/><br/>
            <strong>C:</strong> Bu örnekte "Adjacency Matrix" (Komşuluk Matrisi) kullanılmıştır. En küçük elemanı bulmak için her adımda tüm diziyi tararız. Bu yöntem kodlaması kolay olsa da, çok büyük graflarda yavaştır.
        </p>
      </div>
    </div>
  );
};

export default CodeView;
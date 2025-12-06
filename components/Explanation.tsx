import React from 'react';

const Explanation: React.FC = () => {
  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden text-center">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-argem-blue/20 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
         
         <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
               En Kısa Yolu Bulmanın <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-argem-light to-emerald-400">Matematiksel Büyüsü</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
               Dijkstra Algoritması, Google Maps'ten internet ağlarına kadar her yerde kullanılan, A noktasından B noktasına gitmenin en verimli yolunu bulan temel bir algoritmadır.
            </p>
         </div>
      </div>

      {/* Concept Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
         <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform mx-auto md:mx-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center md:text-left">Greedy (Açgözlü)</h3>
            <p className="text-slate-600 text-sm leading-relaxed text-center md:text-left">
               Algoritma her adımda "o an için en iyi" seçeneği tercih eder. Geleceği düşünmez, sadece şu anki en ucuz komşuya odaklanır.
            </p>
         </div>

         <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform mx-auto md:mx-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center md:text-left">Relaxation (Gevşetme)</h3>
            <p className="text-slate-600 text-sm leading-relaxed text-center md:text-left">
               Daha kısa bir yol bulduğumuzda eski, uzun yolu çöpe atarız. "Bak, buradan gitmek daha kısa sürdü!" diyerek mesafeyi güncelleriz.
            </p>
         </div>

         <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform mx-auto md:mx-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center md:text-left">Garantili Sonuç</h3>
            <p className="text-slate-600 text-sm leading-relaxed text-center md:text-left">
               Pozitif ağırlıklı kenarlar olduğu sürece, Dijkstra her zaman matematiksel olarak en kısa yolu bulmayı garanti eder.
            </p>
         </div>
      </div>

      {/* How it works & Limitations */}
      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl border border-slate-200">
             <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center md:text-left">Nasıl Çalışır?</h2>
             <div className="space-y-6">
                {[
                    "Tüm düğümlerin mesafesini sonsuz (∞), başlangıç düğümünü 0 yap.",
                    "Ziyaret edilmemiş düğümler arasından en küçük mesafeye sahip olanı seç.",
                    "Seçilen düğümün komşularını gez. Yeni mesafe hesabı yap: (Mevcut Mesafe + Yol).",
                    "Eğer yeni mesafe, eski mesafeden kısaysa güncelle (Relaxation).",
                    "Düğümü 'Ziyaret Edildi' olarak işaretle ve bitene kadar tekrarla."
                ].map((step, idx) => (
                    <div key={idx} className="flex gap-6 items-start">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 font-bold shrink-0 text-lg border border-slate-200 shadow-sm">
                            {idx + 1}
                        </div>
                        <p className="text-lg text-slate-700 pt-1">{step}</p>
                    </div>
                ))}
             </div>
          </div>

          <div className="bg-red-50 p-8 rounded-3xl border border-red-100 h-fit">
              <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                 <div className="p-2 bg-red-100 rounded-lg text-red-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                 </div>
                 <h3 className="text-xl font-bold text-red-800">Sınırlamalar</h3>
              </div>
              <p className="text-red-700 text-sm leading-relaxed mb-4 text-center md:text-left">
                  Dijkstra algoritması <strong>negatif ağırlıklı kenarlar</strong> içeren grafiklerde doğru çalışmaz.
              </p>
              <p className="text-red-700 text-sm leading-relaxed mb-6 text-center md:text-left">
                  Eğer "A yolundan gitmek sana 5 puan kazandırır" gibi negatif maliyetler varsa, algoritma sonsuz döngüye girebilir veya yanlış hesaplar.
              </p>
              <div className="bg-white/50 p-4 rounded-xl text-xs font-mono text-red-800 text-center">
                  Negatif kenarlar için: <br/>
                  <strong>Bellman-Ford Algoritması</strong> kullanılır.
              </div>
          </div>
      </div>
    </div>
  );
};

export default Explanation;
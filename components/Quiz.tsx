
import React, { useState, useEffect, useRef } from 'react';

// Soru Tipi
interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Soru Havuzu (15+ Soru)
const QUESTION_BANK: Question[] = [
  {
    id: 1,
    text: "Dijkstra Algoritması'nın temel amacı nedir?",
    options: [
      "Bir grafikteki tüm düğümleri ziyaret etmek.",
      "Ağırlıklı bir grafikte, başlangıç düğümünden diğerlerine olan en kısa yolları bulmak.",
      "Negatif ağırlıklı kenarları olan bir grafikte döngüleri tespit etmek.",
      "Bir grafiği Minimum Spanning Tree (MST) yapısına dönüştürmek.",
      "Veri tabanındaki kayıtları alfabetik sıraya göre dizmek."
    ],
    correctIndex: 1,
    explanation: "Dijkstra, ağırlıklı graflarda (pozitif kenarlı) tek bir kaynaktan diğer tüm düğümlere olan en kısa yolu bulur."
  },
  {
    id: 2,
    text: "Dijkstra algoritmasında en verimli performansı almak için hangi veri yapısı kullanılmalıdır?",
    options: [
      "Stack (Yığın)",
      "Queue (Kuyruk)",
      "Min-Priority Queue (Min-Heap)",
      "Linked List (Bağlı Liste)",
      "Hash Map (Karma Tablosu)"
    ],
    correctIndex: 2,
    explanation: "Min-Heap kullanmak, en küçük mesafeli düğümü O(log V) sürede bulmamızı sağlar, bu da algoritmayı hızlandırır."
  },
  {
    id: 3,
    text: "Dijkstra algoritması hangi durumda DOĞRU ÇALIŞMAZ?",
    options: [
      "Grafikte çok fazla düğüm varsa.",
      "Grafikte negatif ağırlıklı kenarlar (negative weight edges) varsa.",
      "Grafik yönlü (directed) ise.",
      "Grafikte döngüler (cycles) varsa.",
      "Başlangıç düğümü belirtilmemişse."
    ],
    correctIndex: 1,
    explanation: "Negatif kenarlar olduğunda Dijkstra'nın 'bir düğümü işledikten sonra ona daha kısa bir yol bulunamaz' varsayımı bozulur."
  },
  {
    id: 4,
    text: "Algoritmanın başlangıcında, kaynak (source) düğümün mesafesi kaç olarak atanır?",
    options: [
      "Sonsuz (∞)",
      "1",
      "-1",
      "0",
      "Belirsiz (Null)"
    ],
    correctIndex: 3,
    explanation: "Başlangıç düğümünün kendisine olan uzaklığı 0'dır."
  },
  {
    id: 5,
    text: "Binary Heap kullanıldığında Dijkstra algoritmasının zaman karmaşıklığı nedir?",
    options: [
      "O(V²)",
      "O(E + V log V)",
      "O((V + E) log V)",
      "O(V + E)",
      "O(V³)"
    ],
    correctIndex: 2,
    explanation: "Her kenar bir kez işlenir ve heap işlemleri logaritmik zaman alır. Toplamda O(E log V) veya O((V+E) log V) olarak ifade edilir."
  },
  {
    id: 6,
    text: "'Relaxation' (Gevşetme) işlemi ne anlama gelir?",
    options: [
      "Algoritmanın dinlenmesi.",
      "Bulunan yeni yolun, mevcut yoldan daha kısa olup olmadığını kontrol edip güncellenmesi.",
      "Düğümlerin grafikten silinmesi.",
      "Tüm mesafelerin sıfırlanması.",
      "Ziyaret edilen düğümlerin işaretlenmesi."
    ],
    correctIndex: 1,
    explanation: "Relaxation: Eğer u üzerinden v'ye gitmek daha kısaysa, v'nin mesafesini güncelleme işlemidir."
  },
  {
    id: 7,
    text: "Bir düğüm 'ziyaret edildi' (visited) olarak işaretlendiğinde bu ne anlama gelir?",
    options: [
      "O düğüme giden en kısa yol kesinleşmiştir.",
      "O düğüm silinmiştir.",
      "O düğüme henüz hiç gidilmemiştir.",
      "O düğümün komşuları yoktur.",
      "O düğüm bir çıkmaz sokaktır."
    ],
    correctIndex: 0,
    explanation: "Dijkstra'da (negatif kenar yoksa) kuyruktan çekilen ve işlenen düğümün en kısa mesafesi matematiksel olarak kesinleşmiştir."
  },
  {
    id: 8,
    text: "Dijkstra Algoritması hangi algoritma sınıfına girer?",
    options: [
      "Divide and Conquer (Böl ve Yönet)",
      "Dynamic Programming (Dinamik Programlama)",
      "Greedy (Açgözlü) Algoritmalar",
      "Backtracking (Geri İzleme)",
      "Brute Force (Kaba Kuvvet)"
    ],
    correctIndex: 2,
    explanation: "Her adımda o an için 'en iyi' (en kısa mesafeli) seçeneği seçtiği için Greedy bir algoritmadır."
  },
  {
    id: 9,
    text: "Eğer hedef düğüme ulaşıldıysa ve sadece hedef düğümün en kısa yolu isteniyorsa algoritma ne yapmalıdır?",
    options: [
      "Çalışmaya devam etmeli ve tüm grafiği gezmelidir.",
      "Hata verip durmalıdır.",
      "Başa dönmelidir.",
      "Erken sonlandırma (Early exit) yaparak durmalıdır.",
      "Hedef düğümü silip devam etmelidir."
    ],
    correctIndex: 3,
    explanation: "Sadece hedef aranıyorsa, hedef düğüm kuyruktan çekildiği anda algoritma durdurulabilir."
  },
  {
    id: 10,
    text: "Dijkstra algoritması gerçek hayatta en yaygın nerede kullanılır?",
    options: [
      "Satranç oynayan yapay zekalarda.",
      "Google Haritalar ve Navigasyon sistemlerinde.",
      "Hava durumu tahminlerinde.",
      "Resim sıkıştırma algoritmalarında.",
      "Kriptografi ve şifrelemede."
    ],
    correctIndex: 1,
    explanation: "En kısa yol bulma problemi olduğu için harita ve ağ yönlendirme (routing) protokollerinde (OSPF) kullanılır."
  },
  {
    id: 11,
    text: "Aşağıdaki veri yapılarından hangisi Dijkstra için bir alternatif DEĞİLDİR?",
    options: [
      "Sırasız Dizi (Unsorted Array)",
      "Binary Heap",
      "Fibonacci Heap",
      "Stack (Yığın)",
      "Self-Balancing Binary Search Tree"
    ],
    correctIndex: 3,
    explanation: "Stack, LIFO (Son giren ilk çıkar) mantığıyla çalışır ve DFS (Derinlik Öncelikli Arama) için uygundur, Dijkstra için uygun değildir."
  },
  {
    id: 12,
    text: "Fibonacci Heap kullanıldığında Dijkstra'nın teorik karmaşıklığı ne olur?",
    options: [
      "O(E + V log V)",
      "O(V²)",
      "O(E log V)",
      "O(V)",
      "O(1)"
    ],
    correctIndex: 0,
    explanation: "Fibonacci Heap, 'decrease-key' işlemini O(1) amortized sürede yaptığı için teorik olarak en hızlı yöntemdir."
  },
  {
    id: 13,
    text: "Başlangıç düğümünden ulaşılamayan (disconnected) düğümlerin mesafesi algoritma sonunda ne olur?",
    options: [
      "0",
      "-1",
      "Sonsuz (∞)",
      "NaN",
      "Rastgele bir sayı"
    ],
    correctIndex: 2,
    explanation: "Algoritma başında atanan sonsuz değeri değişmez, çünkü o düğümlere giden bir yol bulunamamıştır."
  },
  {
    id: 14,
    text: "Dijkstra ile Bellman-Ford algoritmaları arasındaki temel fark nedir?",
    options: [
      "Dijkstra daha yavaştır.",
      "Bellman-Ford negatif ağırlıklı kenarları yönetebilir, Dijkstra yönetemez.",
      "Dijkstra sadece ağaçlarda (tree) çalışır.",
      "Bellman-Ford en uzun yolu bulur.",
      "Hiçbir fark yoktur."
    ],
    correctIndex: 1,
    explanation: "Bellman-Ford negatif kenarları tespit edebilir ve işleyebilir, ancak Dijkstra'dan daha yavaştır (O(VE))."
  },
  {
    id: 15,
    text: "Bir grafikteki kenar ağırlıkları (weights) neyi temsil edebilir?",
    options: [
      "İki şehir arasındaki mesafe.",
      "Ağdaki gecikme süresi (latency).",
      "Yolculuk maliyeti.",
      "Enerji tüketimi.",
      "Hepsi."
    ],
    correctIndex: 4,
    explanation: "Ağırlıklar soyuttur; mesafe, zaman, para veya enerji gibi minimize edilmek istenen herhangi bir maliyeti temsil edebilir."
  }
];

// Fisher-Yates Shuffle
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

const Quiz: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [name, setName] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({}); // questionId -> selectedOptionIndex
  const [timeLeft, setTimeLeft] = useState(60); // 1 dakika (60 saniye)
  const [score, setScore] = useState(0);
  const [isSent, setIsSent] = useState(false);

  // Timer Logic
  useEffect(() => {
    let timer: any;
    if (step === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (step === 'quiz' && timeLeft === 0) {
        // Time over for current question
        nextQuestion();
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  // Simulate Sending Mail
  useEffect(() => {
    if (step === 'result') {
        const timer = setTimeout(() => {
            setIsSent(true);
        }, 2000);
        return () => clearTimeout(timer);
    }
  }, [step]);

  const startQuiz = () => {
    if (!name.trim()) {
      alert("Lütfen adınızı ve soyadınızı giriniz.");
      return;
    }
    
    const shuffledQuestions = shuffleArray(QUESTION_BANK);
    
    // Soruları ve seçenekleri hazırla
    const processedQuestions = shuffledQuestions.slice(0, 10).map(q => {
      const originalOptions = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correctIndex }));
      const shuffledOptions = shuffleArray(originalOptions);
      return {
        ...q,
        options: shuffledOptions.map(o => o.text),
        correctIndex: shuffledOptions.findIndex(o => o.isCorrect)
      };
    });

    setQuestions(processedQuestions);
    setStep('quiz');
    setTimeLeft(60); // Reset timer to 1 min per question
    setUserAnswers({});
    setCurrentQuestionIndex(0);
  };

  const handleOptionSelect = (optionIndex: number) => {
    const currentQ = questions[currentQuestionIndex];
    setUserAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeLeft(60); // Reset timer for next question
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    setScore(correctCount * 10);
    setStep('result');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- RENDERING ---

  if (step === 'intro') {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 p-10 text-center space-y-8 animate-fade-in">
        <div className="w-20 h-20 bg-argem-blue text-white rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
          ?
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">Sınav Moduna Hoş Geldiniz</h2>
          <p className="text-slate-600">
            Dijkstra algoritması bilginizi test etmeye hazır mısınız?
          </p>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-xl text-left space-y-3 text-sm text-slate-700">
          <p className="flex items-center gap-2">
            <span className="font-bold text-argem-blue">1.</span> Toplam 10 adet çoktan seçmeli soru sorulacaktır.
          </p>
          <p className="flex items-center gap-2">
            <span className="font-bold text-argem-blue">2.</span> Sorular her denemede rastgele seçilir.
          </p>
          <p className="flex items-center gap-2">
            <span className="font-bold text-argem-blue">3.</span> Her soru için <span className="text-red-600 font-bold">1 dakika</span> süreniz vardır.
          </p>
          <p className="flex items-center gap-2">
            <span className="font-bold text-argem-blue">4.</span> Sonuçlarınız otomatik olarak sisteme iletilir.
          </p>
        </div>

        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Adınız ve Soyadınız" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-argem-blue outline-none transition-colors text-lg text-center font-bold text-slate-800"
          />
          <button 
            onClick={startQuiz}
            className="w-full py-4 bg-argem-blue text-white rounded-xl font-black text-lg hover:bg-blue-800 transition-transform transform hover:scale-[1.02] shadow-lg shadow-blue-500/30"
          >
            Sınavı Başlat
          </button>
        </div>
      </div>
    );
  }

  if (step === 'quiz') {
    const currentQ = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / 10) * 100;

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        {/* Header: Timer & Progress */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center sticky top-24 z-30">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
               {currentQuestionIndex + 1}/10
             </div>
             <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-argem-blue transition-all duration-500" style={{ width: `${progress}%` }}></div>
             </div>
          </div>
          
          <div className={`px-4 py-2 rounded-lg font-mono font-bold text-xl flex items-center gap-2 ${timeLeft < 20 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-700'}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 min-h-[400px] flex flex-col">
           <h3 className="text-2xl font-bold text-slate-800 mb-8 leading-snug">
             {currentQ.text}
           </h3>

           <div className="space-y-3 flex-1">
             {currentQ.options.map((option, idx) => (
               <button
                 key={idx}
                 onClick={() => handleOptionSelect(idx)}
                 className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 group ${
                   userAnswers[currentQ.id] === idx 
                   ? 'border-argem-blue bg-blue-50 text-argem-blue font-bold shadow-md' 
                   : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-600'
                 }`}
               >
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border ${
                    userAnswers[currentQ.id] === idx ? 'bg-argem-blue text-white border-argem-blue' : 'bg-white border-slate-300 text-slate-400 group-hover:border-blue-300'
                 }`}>
                    {String.fromCharCode(65 + idx)}
                 </div>
                 {option}
               </button>
             ))}
           </div>

           <div className="mt-8 flex justify-end">
             <button
               onClick={nextQuestion}
               className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-colors"
             >
               {currentQuestionIndex === 9 ? 'Sınavı Bitir' : 'Sonraki Soru'}
             </button>
           </div>
        </div>
      </div>
    );
  }

  // Result Step
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Score Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-10 text-center shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
           <h2 className="text-3xl font-bold mb-2">Sınav Tamamlandı</h2>
           <p className="text-slate-300 mb-6">{name}</p>
           
           <div className="inline-block p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <span className="block text-sm text-slate-300 uppercase tracking-widest mb-1">Toplam Puan</span>
              <span className={`text-6xl font-black ${score >= 70 ? 'text-emerald-400' : score >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                {score}
              </span>
              <span className="text-2xl text-slate-400">/100</span>
           </div>

           {/* Auto Send Simulation */}
           <div className="mt-8 flex flex-col items-center justify-center gap-2 h-16">
              {!isSent ? (
                  <div className="flex items-center gap-3 text-blue-300 animate-pulse">
                      <svg className="animate-spin h-5 w-5 text-blue-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="font-bold tracking-wide text-sm">Sonuçlar mozdemir@argem.k12.tr adresine iletiliyor...</span>
                  </div>
              ) : (
                  <div className="flex items-center gap-2 text-emerald-400 animate-fade-in-up">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      <span className="font-bold tracking-wide text-sm">Sonuçlar başarıyla sisteme kaydedildi.</span>
                  </div>
              )}
           </div>
        </div>
      </div>

      {/* Answers Review */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800 px-2">Cevap Anahtarı ve Açıklamalar</h3>
        
        {questions.map((q, idx) => {
          const userAnswer = userAnswers[q.id];
          const isCorrect = userAnswer === q.correctIndex;

          return (
            <div key={idx} className={`bg-white p-6 rounded-2xl shadow-sm border-l-8 ${isCorrect ? 'border-emerald-500' : 'border-red-500'}`}>
               <div className="flex items-start justify-between gap-4 mb-3">
                 <h4 className="font-bold text-slate-800 text-lg">
                   <span className="mr-2 text-slate-400">{idx + 1}.</span>
                   {q.text}
                 </h4>
                 {isCorrect ? (
                   <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold shrink-0">DOĞRU</span>
                 ) : (
                   <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold shrink-0">YANLIŞ</span>
                 )}
               </div>

               <div className="space-y-2 mb-4">
                 <div className="flex items-center gap-2 text-sm">
                   <span className="font-bold text-slate-500 w-24">Doğru Cevap:</span>
                   <span className="text-emerald-600 font-bold">{q.options[q.correctIndex]}</span>
                 </div>
                 
                 {!isCorrect && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-bold text-slate-500 w-24">Senin Cevabın:</span>
                      <span className="text-red-500 font-medium decoration-slice">
                        {userAnswer !== undefined ? q.options[userAnswer] : "Boş Bırakıldı"}
                      </span>
                    </div>
                 )}
               </div>

               <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 border border-slate-100">
                 <span className="font-bold text-argem-blue block mb-1">Açıklama:</span>
                 {q.explanation}
               </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-center pt-8">
        <button 
           onClick={() => setStep('intro')}
           className="px-6 py-2 text-slate-500 font-bold hover:text-slate-800 transition-colors"
        >
          Sınavdan Çık / Yeni Sınav
        </button>
      </div>
    </div>
  );
};

export default Quiz;

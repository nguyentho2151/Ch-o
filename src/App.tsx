import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Languages, 
  Search, 
  Volume2, 
  BookOpen, 
  GraduationCap, 
  MessageSquare, 
  Sparkles,
  Loader2,
  ArrowRight
} from 'lucide-react';
import { analyzeText, type AnalysisResult } from './services/geminiService';

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeText(input);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Đã có lỗi xảy ra. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 text-indigo-900 font-sans selection:bg-orange-100 flex flex-col">
      {/* Header Section */}
      <header className="h-20 bg-white border-b-4 border-indigo-100 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <span className="text-white font-bold text-2xl">K&G</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-indigo-900 leading-tight uppercase tracking-tight">
              Trung Kiên & Gia Định <span className="text-orange-500">EN</span>
            </h1>
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
              Học Tiếng Anh Lớp 3 - 9
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="bg-indigo-100 px-4 py-2 rounded-full">
            <span className="text-indigo-700 font-bold text-sm">Học sinh Lớp 3-9</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-400 border-2 border-white shadow-sm flex items-center justify-center text-white">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 p-6 grid grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        
        {/* Left Side: Input & Translation */}
        <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          {/* Input Area */}
          <div className="bg-white rounded-[2rem] p-6 shadow-xl border-b-8 border-indigo-200 flex flex-col h-full min-h-[400px]">
            <label className="text-sm font-bold text-indigo-900 mb-4 flex items-center gap-2 uppercase tracking-wider">
              <span className="w-3 h-3 bg-indigo-600 rounded-full"></span> NHẬP NỘI DUNG CỦA BẠN
            </label>
            <textarea 
              className="flex-1 bg-indigo-50/50 rounded-2xl p-6 text-indigo-900 text-lg font-medium focus:outline-none focus:ring-4 focus:ring-indigo-100 resize-none placeholder-indigo-300 transition-all border border-indigo-100" 
              placeholder="Nhập tiếng Việt hoặc tiếng Anh tại đây..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            {error && (
              <p className="mt-4 text-red-500 text-sm font-bold bg-red-50 p-3 rounded-xl border border-red-100">
                ⚠️ {error}
              </p>
            )}
            <button 
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              className={`mt-4 w-full text-white font-black py-5 rounded-2xl transition-all shadow-lg active:translate-y-1 uppercase tracking-widest flex items-center justify-center gap-2 ${
                loading || !input.trim() 
                  ? 'bg-indigo-300 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  ĐANG XỬ LÝ...
                </>
              ) : (
                <>
                  PHÂN TÍCH NGAY ✨
                </>
              )}
            </button>
          </div>

          {/* Translation Result */}
          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-orange-500 rounded-[2rem] p-8 shadow-xl border-b-8 border-orange-700"
              >
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs font-bold text-orange-100 uppercase tracking-widest italic">English Translation</label>
                  <button 
                    onClick={() => speak(result.englishTranslation)}
                    className="bg-white text-orange-600 p-3 rounded-full shadow-md hover:scale-110 active:scale-95 transition-all"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-white text-2xl font-bold leading-relaxed">{result.englishTranslation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right Side: Analysis & Vocabulary */}
        <section className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          {!result && !loading && (
            <div className="flex-1 bg-white/50 rounded-[2rem] border-4 border-dashed border-indigo-100 flex flex-col items-center justify-center text-indigo-300 p-12 text-center">
              <Sparkles className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-xl font-bold italic uppercase tracking-widest">Hãy bắt đầu hành trình học tập của bạn!</p>
            </div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="contents"
            >
              {/* Grammar Analysis */}
              <div className="bg-white rounded-[2rem] p-8 shadow-xl border-b-8 border-blue-100 flex flex-col transition-all hover:shadow-2xl">
                <h3 className="text-indigo-900 font-black text-xl mb-6 flex items-center gap-2 italic underline decoration-orange-400 underline-offset-4">
                  <BookOpen className="w-6 h-6 text-orange-500" />
                  CẤU TRÚC NGỮ PHÁP:
                </h3>
                <div className="grammar-content text-indigo-700 leading-relaxed font-medium bg-indigo-50/50 p-6 rounded-2xl border border-indigo-50">
                  <div 
                    dangerouslySetInnerHTML={{ 
                      __html: result.grammarAnalysis
                        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-900 font-black">$1</strong>')
                        .replace(/\n/g, '<br/>') 
                    }} 
                  />
                </div>
              </div>

              {/* Vocabulary Grid */}
              <div className="bg-white rounded-[2rem] p-8 shadow-xl border-b-8 border-green-100 flex-1 flex flex-col min-h-[300px]">
                <h3 className="text-indigo-900 font-black text-xl mb-6 flex items-center gap-2">
                  <Languages className="w-6 h-6 text-green-500" />
                  TỪ VỰNG CẦN NHỚ:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {result.vocabulary.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center justify-between p-4 bg-green-50/50 rounded-2xl border-2 border-transparent hover:border-green-300 hover:bg-white transition-all group"
                    >
                      <div>
                        <p className="text-green-800 font-black text-lg group-hover:text-green-600 transition-colors uppercase tracking-tight">{item.word}</p>
                        <div className="flex items-center gap-2">
                          <p className="text-green-500 text-xs font-bold font-mono tracking-tighter uppercase">{item.ipa}</p>
                          <span className="w-1 h-1 bg-green-300 rounded-full"></span>
                          <p className="text-green-600 text-xs font-bold italic uppercase">{item.meaning}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => speak(item.word)}
                        className="bg-green-100 p-3 rounded-xl text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Context Advice */}
              <div className="bg-indigo-900 rounded-[2rem] p-6 shadow-xl flex items-start gap-6 border-b-8 border-black">
                <div className="w-14 h-14 bg-orange-400 rounded-2xl flex items-center justify-center shrink-0 shadow-lg animate-bounce duration-[3000ms]">
                  <Sparkles className="text-white w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-orange-400 font-black text-base uppercase mb-2 italic tracking-widest flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    LỜI KHUYÊN TỪ GIA ĐỊNH EN
                  </h4>
                  <p className="text-indigo-100 text-base leading-relaxed font-semibold italic">
                    {result.contextAdvice}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

        </section>
      </main>

      {/* Footer Decorative */}
      <footer className="h-16 bg-white/50 px-8 flex items-center justify-center border-t border-indigo-100 shrink-0 mt-8">
        <p className="text-[10px] sm:text-xs font-black text-indigo-400 tracking-[0.3em] uppercase text-center">
          Đồng hành cùng học sinh Việt vươn tầm quốc tế 🇻🇳 🌎
        </p>
      </footer>
    </div>
  );
}

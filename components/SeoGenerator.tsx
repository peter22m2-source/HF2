import React, { useState } from 'react';
import { Search, Loader2, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { generateSeoOptimization } from '../services/geminiService';
import { SeoResult } from '../types';

const SeoGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!topic || !content) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generateSeoOptimization(content, topic);
      setResult(data);
    } catch (err) {
      setError("حدث خطأ أثناء الاتصال بالذكاء الاصطناعي. تأكد من إعداد مفتاح API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          محسن محركات البحث الذكي (SEO)
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          أدخل موضوع صفحتك والمحتوى، وسيقوم الذكاء الاصطناعي بإنشاء العناوين والأوصاف والكلمات المفتاحية المثالية لتصدر نتائج البحث.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  الكلمة المفتاحية أو الموضوع
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="مثال: تسويق الكتروني، تصميم ديكور..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  نبدة عن المحتوى
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  placeholder="اكتب وصفاً مختصراً لمحتوى الصفحة أو الخدمات التي تقدمها..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                />
              </div>

              <button
                onClick={handleOptimize}
                disabled={loading || !topic || !content}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-slate-400 text-white font-bold py-3 rounded-xl shadow-md transition-all flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
                {loading ? 'جاري التحليل...' : 'تحليل وتحسين الآن'}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-3">
              <AlertCircle size={20} />
              <p>{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-primary-100 dark:border-primary-900/30 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500"></div>
               
               <div className="space-y-6">
                 <div>
                   <h3 className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold mb-2">عنوان الصفحة (Title Tag)</h3>
                   <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium">
                     {result.title}
                   </div>
                 </div>

                 <div>
                   <h3 className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold mb-2">الوصف التعريفي (Meta Description)</h3>
                   <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">
                     {result.metaDescription}
                   </div>
                 </div>

                 <div>
                   <h3 className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold mb-2">الكلمات المفتاحية المقترحة</h3>
                   <div className="flex flex-wrap gap-2">
                     {result.keywords.map((kw, idx) => (
                       <span key={idx} className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-bold border border-primary-100 dark:border-primary-800">
                         #{kw}
                       </span>
                     ))}
                   </div>
                 </div>

                 <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800">
                   <h3 className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold mb-2">
                     <CheckCircle size={18} />
                     نصائح التحسين
                   </h3>
                   <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed whitespace-pre-line">
                     {result.suggestions}
                   </p>
                 </div>
               </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center p-8 text-slate-400">
              <RefreshCw size={48} className="mb-4 opacity-50" />
              <p className="font-medium">النتائج ستظهر هنا</p>
              <p className="text-sm mt-2">قم بملء البيانات واضغط على زر التحليل لترى سحر الذكاء الاصطناعي.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeoGenerator;

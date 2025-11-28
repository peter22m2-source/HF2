import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SeoGenerator from './components/SeoGenerator';
import ChatAssistant from './components/ChatAssistant';
import { AppSection, Language, LanguageCode, Translation } from './types';
import { translations } from './locales';
import { Zap, Shield, ChevronRight, Mail, Phone, Server, Layers, Cpu, Check, X, CreditCard, Loader2, HelpCircle, Users, Target, Rocket, ChevronDown, Play, Clock, Gift, Code2, Globe, Database, Terminal } from 'lucide-react';

// --- Language Configuration ---
const languages: Record<LanguageCode, Language> = {
  ar: { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  en: { code: 'en', name: 'English', flag: '🇺🇸', dir: 'ltr' },
  fr: { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  es: { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  pt: { code: 'pt', name: 'Português', flag: '🇧🇷', dir: 'ltr' },
  it: { code: 'it', name: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  de: { code: 'de', name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  hu: { code: 'hu', name: 'Magyar', flag: '🇭🇺', dir: 'ltr' },
};

// --- Animation Helper ---

const FadeInSection: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          if (domRef.current) observer.unobserve(domRef.current);
        }
      });
    }, { threshold: 0.1 });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [delay]);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// --- Special Offer Banner ---

const SpecialOffer: React.FC<{ content: Translation['offer'] }> = ({ content }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 text-white py-2 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-r from-accent-600/20 to-primary-600/20 animate-pulse"></div>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm font-medium relative z-10 text-center">
        <div className="flex items-center gap-2 text-accent-400">
           <Gift size={16} />
           <span className="font-bold">{content.label}</span>
        </div>
        <span>{content.text}</span>
        <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded">
           <Clock size={12} />
           <span className="font-mono font-bold">
             {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
           </span>
        </div>
      </div>
    </div>
  );
};

// --- Video Modal ---

const VideoModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-black rounded-2xl w-full max-w-4xl aspect-video shadow-2xl border border-slate-700 overflow-hidden animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white z-20 bg-black/50 rounded-full p-2">
           <X size={24} />
        </button>
        <div className="w-full h-full flex flex-col items-center justify-center text-white bg-slate-900">
           <div className="relative">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center pl-1 animate-pulse">
                 <Play size={40} fill="white" />
              </div>
           </div>
           <h3 className="mt-8 text-xl font-bold">MaxiPres Video Tour</h3>
        </div>
      </div>
    </div>
  );
};

// --- Templates Gallery ---

const TemplatesGallery: React.FC<{ content: Translation['templates'] }> = ({ content }) => {
  const templates = [
    { name: content.cats.ecommerce, cat: "E-Commerce", color: "from-blue-500 to-cyan-500" },
    { name: content.cats.business, cat: "Business", color: "from-purple-500 to-pink-500" },
    { name: content.cats.blog, cat: "Blog", color: "from-emerald-500 to-teal-500" },
    { name: content.cats.portfolio, cat: "Portfolio", color: "from-amber-500 to-orange-500" }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary-600 dark:text-primary-400 font-bold uppercase text-xs tracking-wider">{content.title_small}</span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{content.title_large}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {templates.map((t, i) => (
             <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                   <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-md">
                      <Layers className="text-white" size={32} />
                   </div>
                   <h3 className="text-2xl font-bold text-white mb-1">{t.name}</h3>
                   <span className="text-white/80 text-sm font-medium uppercase tracking-widest">{t.cat}</span>
                   <button className="mt-8 px-6 py-2 bg-white text-slate-900 rounded-full font-bold text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                     {content.preview_btn}
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

// --- Tech Stack (Languages) ---

const TechStack: React.FC<{ title: string }> = ({ title }) => {
    const techs = [
        { name: "WordPress", icon: <Globe size={24} /> },
        { name: "PHP 8.2", icon: <Code2 size={24} /> },
        { name: "React", icon: <Cpu size={24} /> },
        { name: "MySQL", icon: <Database size={24} /> },
        { name: "Node.js", icon: <Server size={24} /> },
        { name: "Linux", icon: <Terminal size={24} /> },
    ];

    return (
        <div className="bg-slate-900 border-t border-slate-800 py-12 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 text-center mb-8">
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-widest">{title}</p>
            </div>
            <div className="flex justify-center gap-8 md:gap-16 flex-wrap px-4 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                {techs.map((tech, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                        {tech.icon}
                        <span className="font-bold text-lg">{tech.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- FAQ Component ---

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 dark:border-slate-800 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-6 text-start group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-primary-600 dark:text-primary-400' : 'text-slate-800 dark:text-slate-200 group-hover:text-primary-600'}`}>
          {question}
        </span>
        <span className={`mx-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-600' : 'text-slate-400'}`}>
          <ChevronDown />
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base ltr:pl-8 ltr:border-l-2 rtl:pr-8 rtl:border-r-2 border-primary-100 dark:border-primary-900/50">
          {answer}
        </p>
      </div>
    </div>
  );
};

// --- Payment Components ---

const PayPalLogo = () => (
  <svg className="h-6 w-auto" viewBox="0 0 125 33" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M46.215 13.564c-.38-4.9-3.95-6.96-8.7-6.96h-7.6c-.63 0-1.2.45-1.32 1.07l-3.35 21.14c-.06.39.24.73.64.73h4.48c.55 0 1.05-.4 1.14-.95l.95-5.99c.07-.44.45-.76.9-.76h2.72c4.76 0 8.52-1.92 9.38-6.38.35-1.84.14-3.32-.8-4.43" fill="#253B80"/>
    <path d="M48.215 11.234c-.45-2.07-2.32-3.48-5.45-3.48h-7.24c-.65 0-1.2.45-1.32 1.1l-4.22 26.65c-.06.38.24.71.63.71h5.36c.55 0 1.04-.4 1.13-.94l.87-5.52c.07-.44.45-.76.9-.76h2.12c7.22 0 11.18-3.5 12.3-10.29.35-2.12.18-3.79-.86-5.06-1.04-1.27-2.73-1.93-4.22-2.41" fill="#179BD7"/>
    <path d="M43.215 13.564c-.38-4.9-3.95-6.96-8.7-6.96h-7.6c-.63 0-1.2.45-1.32 1.07l-3.35 21.14c-.06.39.24.73.64.73h4.48c.55 0 1.05-.4 1.14-.95l.95-5.99c.07-.44.45-.76.9-.76h2.72c4.76 0 8.52-1.92 9.38-6.38.35-1.84.14-3.32-.8-4.43" fill="#222D65"/>
    <path d="M20.215 13.564c-.38-4.9-3.95-6.96-8.7-6.96H3.915c-.63 0-1.2.45-1.32 1.07L-.755 28.814c-.06.39.24.73.64.73h4.48c.55 0 1.05-.4 1.14-.95l.95-5.99c.07-.44.45-.76.9-.76h2.72c4.76 0 8.52-1.92 9.38-6.38.35-1.84.14-3.32-.8-4.43" fill="#253B80"/>
  </svg>
);

const CheckoutModal: React.FC<{
  plan: { name: string; price: string; features: string[] } | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ plan, isOpen, onClose }) => {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');

  useEffect(() => {
    if (isOpen) setStep('details');
  }, [isOpen]);

  if (!isOpen || !plan) return null;

  const handlePayment = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-dark-card rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
        
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Checkout</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          {step === 'details' && (
            <>
              <div className="mb-8 bg-primary-50 dark:bg-primary-900/10 p-4 rounded-xl border border-primary-100 dark:border-primary-800/30 flex justify-between items-center">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Selected Plan</p>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h4>
                </div>
                <div className="text-end">
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Price</p>
                  <h4 className="text-xl font-black text-primary-600 dark:text-primary-400">${plan.price}</h4>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input type="email" placeholder="name@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handlePayment}
                  className="w-full bg-[#FFC439] hover:bg-[#F4BB2E] text-slate-900 py-4 rounded-xl font-bold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Pay with <PayPalLogo />
                  </span>
                </button>
                <div className="text-center text-xs text-slate-400 mt-2 flex items-center justify-center gap-2">
                  <Shield size={12} />
                  <span>100% Secure & Encrypted</span>
                </div>
              </div>
            </>
          )}

          {step === 'processing' && (
            <div className="text-center py-12">
              <Loader2 size={48} className="mx-auto text-primary-500 animate-spin mb-4" />
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Connecting to PayPal...</h4>
              <p className="text-slate-500">Please wait.</p>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                <Check size={40} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Success! 🚀</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xs mx-auto">
                Thank you for joining MaxiPres. Check your email for details.
              </p>
              <button 
                onClick={onClose}
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);
  const [currentLangCode, setCurrentLangCode] = useState<LanguageCode>('ar');
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string; features: string[] } | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Derive current language object and translation
  const currentLang = languages[currentLangCode];
  const t = translations[currentLangCode];

  // Handle direction and language changes
  useEffect(() => {
    document.documentElement.dir = currentLang.dir;
    document.documentElement.lang = currentLang.code;
  }, [currentLangCode]);

  // SEO: Dynamic Title Change
  useEffect(() => {
    // Simple title update based on lang
    document.title = `MaxiPres | ${t.nav.home}`;
  }, [currentSection, currentLangCode]);

  const handleSelectPlan = (plan: { name: string; price: string; features: string[] }) => {
    setSelectedPlan(plan);
    setIsCheckoutOpen(true);
  };

  const handleFooterNavigation = (section: AppSection) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const plans = [
    { ...t.pricing.plans.starter, price: '29', recommended: false },
    { ...t.pricing.plans.pro, price: '59', recommended: true },
    { ...t.pricing.plans.business, price: '199', recommended: false },
  ];

  const faqs = [
    { question: "Do I need coding skills?", answer: "No, MaxiPres is designed for everyone. AI tools make it easy." },
    { question: "Difference from standard hosting?", answer: "We provide an integrated platform with AI, SEO tools, and auto-scaling." },
    { question: "Do I own my site?", answer: "Yes, 100%. You own code and data." },
  ];

  const renderContent = () => {
    switch (currentSection) {
      case AppSection.HOME:
        return (
          <>
            <FadeInSection>
              <Hero 
                onCtaClick={() => setCurrentSection(AppSection.SEO_TOOLS)} 
                onWatchVideoClick={() => setIsVideoModalOpen(true)} 
                content={t.hero}
                lang={currentLang}
              />
            </FadeInSection>

            {/* Supported Languages / Tech Stack Section */}
            <FadeInSection>
               <TechStack title={t.tech_stack_title} />
            </FadeInSection>
            
            {/* Templates Gallery Section */}
            <FadeInSection>
               <TemplatesGallery content={t.templates} />
            </FadeInSection>

            <section className="py-24 bg-white dark:bg-dark-bg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent"></div>
              
              <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                  <span className="text-primary-600 dark:text-primary-400 font-bold tracking-wider uppercase text-sm mb-2 block">{t.why.title_small}</span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                    {t.why.title_large}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                    {t.why.subtitle}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
                  
                  <div className="md:col-span-2 rounded-3xl bg-slate-50 dark:bg-dark-card p-8 border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:border-primary-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-500/20 transition-colors"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                      <div>
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
                          <Zap size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{t.why.speed_title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-md">
                          {t.why.speed_desc}
                        </p>
                      </div>
                      <div className="mt-8 flex gap-2">
                        {['TTFB < 100ms', '99.9% Uptime', 'Auto Scaling'].map((tag, i) => (
                           <span key={i} className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-700">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:row-span-2 rounded-3xl bg-slate-900 text-white p-8 border border-slate-800 relative overflow-hidden flex flex-col justify-between group">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-primary-900/50"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 backdrop-blur-sm">
                        <Layers size={28} />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{t.why.readiness_title}</h3>
                      <p className="text-slate-300 leading-relaxed mb-6">
                        {t.why.readiness_desc}
                      </p>
                      <ul className="space-y-3">
                         {[1, 2, 3].map((i) => (
                           <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                             <Check className="text-green-400" size={16} />
                             <span>WP Optimized</span>
                           </li>
                         ))}
                      </ul>
                    </div>
                    <div className="relative z-10 mt-6 pt-6 border-t border-white/10">
                       <button 
                        onClick={() => setCurrentSection(AppSection.SERVICES)}
                        className="w-full py-3 bg-primary-600 rounded-xl font-bold hover:bg-primary-500 transition-colors"
                       >
                         {t.why.readiness_btn}
                       </button>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-gradient-to-br from-accent-50 to-white dark:from-dark-card dark:to-slate-900 p-8 border border-accent-100 dark:border-slate-800 relative overflow-hidden group">
                     <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                        <Cpu className="text-accent-500 opacity-20 group-hover:opacity-40 transition-opacity transform group-hover:rotate-12 duration-500" size={80} />
                     </div>
                     <div className="relative z-10">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                          <Cpu size={20} className="text-accent-500" />
                          {t.why.intelligence_title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {t.why.intelligence_desc}
                        </p>
                     </div>
                  </div>

                  <div className="rounded-3xl bg-white dark:bg-dark-card p-8 border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:shadow-xl transition-all">
                     <div className="relative z-10">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                          <Shield size={20} className="text-emerald-500" />
                          {t.why.ownership_title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {t.why.ownership_desc}
                        </p>
                     </div>
                  </div>

                </div>
              </FadeInSection>
            </section>

             <section className="py-20 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800">
                <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                   <div className="mb-12 text-center">
                      <span className="px-3 py-1 bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 rounded-full text-xs font-bold mb-4 inline-block">AI Demo</span>
                      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t.nav.ai_tools}</h2>
                   </div>
                   <SeoGenerator />
                </FadeInSection>
             </section>
          </>
        );
      case AppSection.SEO_TOOLS:
        return (
            <FadeInSection>
                <SeoGenerator />
            </FadeInSection>
        );
      case AppSection.SERVICES:
        return (
          <div className="py-24 max-w-7xl mx-auto px-4">
             <FadeInSection className="text-center mb-16">
                  <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4">{t.pricing.title}</h2>
                  <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{t.pricing.subtitle}</p>
            </FadeInSection>
            <FadeInSection className="grid gap-8 md:grid-cols-3 mb-24" delay={200}>
              {plans.map((plan, i) => (
                <div key={i} className={`relative bg-white dark:bg-dark-card rounded-3xl p-8 border ${plan.recommended ? 'border-primary-500 ring-4 ring-primary-500/10' : 'border-slate-200 dark:border-slate-800'} shadow-lg flex flex-col transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl`}>
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-md">
                      {t.pricing.bestseller}
                    </div>
                  )}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white">${plan.price}</span>
                      <span className="text-slate-500">{t.pricing.per_month}</span>
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                        <Check size={18} className="text-green-500 flex-shrink-0" />
                        <span className="text-sm font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-4 rounded-xl font-bold transition-all ${
                    plan.recommended 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/30' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}>
                    {t.pricing.subscribe_btn}
                  </button>
                </div>
              ))}
            </FadeInSection>
          </div>
        );
      case AppSection.ABOUT:
        return (
          <div className="py-24 max-w-7xl mx-auto px-4">
            {/* Mission Header */}
            <FadeInSection className="text-center mb-20">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-2xl mx-auto flex items-center justify-center text-primary-600 mb-8">
                 <Rocket size={40} />
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8">
                {t.about.title}
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                {t.about.desc}
              </p>
            </FadeInSection>

            {/* Values Grid */}
            <FadeInSection className="grid md:grid-cols-3 gap-8 mb-24" delay={200}>
               <div className="bg-white dark:bg-dark-card p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
                  <Target className="text-accent-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-3 dark:text-white">{t.about.mission_title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.about.mission_desc}
                  </p>
               </div>
               <div className="bg-white dark:bg-dark-card p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
                  <Shield className="text-emerald-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-3 dark:text-white">{t.about.values_title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.about.values_desc}
                  </p>
               </div>
               <div className="bg-white dark:bg-dark-card p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
                  <Users className="text-primary-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-3 dark:text-white">{t.about.community_title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.about.community_desc}
                  </p>
               </div>
            </FadeInSection>

            {/* FAQ Section */}
            <FadeInSection className="bg-slate-50 dark:bg-dark-card/50 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800" delay={300}>
               <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
                   <HelpCircle className="text-primary-500" />
                   FAQ
                 </h2>
                 <p className="text-slate-600 dark:text-slate-400">Quick answers to common questions</p>
               </div>
               
               <div className="max-w-3xl mx-auto space-y-2">
                  {faqs.map((faq, idx) => (
                    <FaqItem key={idx} question={faq.question} answer={faq.answer} />
                  ))}
               </div>
            </FadeInSection>
          </div>
        );
      case AppSection.CONTACT:
          return (
            <FadeInSection className="py-24 max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                   <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">{t.contact.title}</h2>
                   <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">{t.contact.subtitle}</p>
                   
                   <div className="space-y-6">
                     <div className="flex items-center gap-4 bg-white dark:bg-dark-card p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                       <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full text-primary-600">
                         <Mail size={24} />
                       </div>
                       <div>
                         <p className="font-semibold text-slate-900 dark:text-white">{t.contact.sales}</p>
                         <p className="text-slate-600 dark:text-slate-400">sales@maxipres.com</p>
                       </div>
                     </div>
                     <div className="flex items-center gap-4 bg-white dark:bg-dark-card p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                       <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full text-primary-600">
                         <Phone size={24} />
                       </div>
                       <div>
                         <p className="font-semibold text-slate-900 dark:text-white">{t.contact.support}</p>
                         <p className="text-slate-600 dark:text-slate-400">800-MAXI-PRES</p>
                       </div>
                     </div>
                   </div>
                </div>
                
                <div className="bg-white dark:bg-dark-card p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.contact.form.fname}</label>
                          <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.contact.form.lname}</label>
                          <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none" />
                        </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.contact.form.email}</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.contact.form.message}</label>
                      <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                    </div>
                    <button type="button" className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg">
                      {t.contact.form.submit}
                    </button>
                  </form>
                </div>
              </div>
            </FadeInSection>
          );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-white font-sans selection:bg-primary-500 selection:text-white ${currentLang.dir}`}>
      <SpecialOffer content={t.offer} />
      <Navbar 
        currentSection={currentSection} 
        onNavigate={setCurrentSection} 
        currentLang={currentLang}
        setLang={setCurrentLangCode}
        content={t.nav}
      />
      
      <main className="min-h-screen">
        {renderContent()}
      </main>

      <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary-900/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-4">
                 <div className="bg-primary-600 p-1.5 rounded-lg">
                    <Server size={20} className="text-white" />
                 </div>
                 <h3 className="text-2xl font-black text-white">MaxiPres.</h3>
             </div>
             <p className="text-slate-500 leading-relaxed max-w-sm mb-6">
               {t.footer.desc}
             </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">{t.footer.product}</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><button onClick={() => handleFooterNavigation(AppSection.SERVICES)} className="hover:text-primary-400 cursor-pointer transition-colors">{t.nav.features}</button></li>
              <li><button onClick={() => handleFooterNavigation(AppSection.SERVICES)} className="hover:text-primary-400 cursor-pointer transition-colors">{t.nav.ai_tools}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">{t.footer.company}</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><button onClick={() => handleFooterNavigation(AppSection.ABOUT)} className="hover:text-primary-400 cursor-pointer transition-colors">{t.nav.about}</button></li>
              <li><button onClick={() => handleFooterNavigation(AppSection.CONTACT)} className="hover:text-primary-400 cursor-pointer transition-colors">{t.nav.contact}</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
           {t.footer.rights} © {new Date().getFullYear()} MaxiPres Inc.
        </div>
      </footer>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        plan={selectedPlan} 
      />
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
      <ChatAssistant />
    </div>
  );
};

export default App;
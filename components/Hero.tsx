import React from 'react';
import { ArrowLeft, Gauge, Lock, Sparkles, Box, ShieldCheck, PlayCircle, ArrowRight } from 'lucide-react';
import { Translation, Language } from '../types';

interface HeroProps {
  onCtaClick: () => void;
  onWatchVideoClick: () => void;
  content: Translation['hero'];
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick, onWatchVideoClick, content, lang }) => {
  const ArrowIcon = lang.dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Abstract Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] right-[10%] rtl:right-[10%] ltr:left-[60%] w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-[40%] -left-[10%] rtl:-left-[10%] ltr:right-[60%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Security Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50/80 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 backdrop-blur-sm shadow-sm mb-8 animate-in fade-in zoom-in duration-700 cursor-default hover:bg-emerald-100 transition-colors">
          <ShieldCheck size={16} className="text-emerald-500" />
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide">
             {content.secure_badge}
          </span>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-8">
          {content.title_prefix} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-primary-400 to-accent-500">{content.title_highlight}</span> <br />
          {content.title_suffix}
        </h1>
        
        <p className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium">
          {content.description}
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button 
            onClick={onCtaClick}
            className="group px-8 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-lg shadow-2xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-1 transition-all flex items-center gap-3"
          >
            {content.cta_primary}
            <ArrowIcon size={20} className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={onWatchVideoClick}
            className="group px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
          >
            <PlayCircle size={20} className="text-accent-500 group-hover:scale-110 transition-transform" />
            {content.cta_secondary}
          </button>
        </div>

        {/* Value Props Grid (Mini Bento) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left rtl:text-right">
          {[
            { icon: <Gauge className="text-blue-500" />, title: content.stats.speed, val: "10x", desc: "Performance" },
            { icon: <Box className="text-purple-500" />, title: content.stats.readiness, val: "100%", desc: "Instant" },
            { icon: <Sparkles className="text-amber-500" />, title: content.stats.intelligence, val: "AI", desc: "Built-in" },
            { icon: <Lock className="text-emerald-500" />, title: content.stats.ownership, val: "SECURE", desc: "Hosting" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col items-center text-center hover:border-primary-500/30 transition-colors group cursor-default">
              <div className="mb-2 p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:scale-110 transition-transform">{item.icon}</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">{item.val}</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{item.title}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Hero;
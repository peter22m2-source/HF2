import React, { useState } from 'react';
import { Menu, X, Cpu, Zap, Globe, ChevronDown } from 'lucide-react';
import { AppSection, Language, LanguageCode, Translation } from '../types';

interface NavbarProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
  currentLang: Language;
  setLang: (code: LanguageCode) => void;
  content: Translation['nav'];
}

const languages: Language[] = [
  { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'en', name: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'pt', name: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺', dir: 'ltr' },
];

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate, currentLang, setLang, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const navItems = [
    { id: AppSection.HOME, label: content.home },
    { id: AppSection.SERVICES, label: content.features },
    { id: AppSection.SEO_TOOLS, label: content.ai_tools },
    { id: AppSection.ABOUT, label: content.about },
  ];

  return (
    <nav className="fixed w-full z-50 glass-panel shadow-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate(AppSection.HOME)}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
              <div className="relative bg-slate-900 dark:bg-slate-800 border border-slate-700 p-2 rounded-xl text-primary-500">
                <Cpu size={24} className="group-hover:text-accent-500 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tighter text-slate-900 dark:text-white leading-none">
                Maxi<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">Pres</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-slate-500 dark:text-slate-400">
                Wp Platform
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center space-x-6 space-x-reverse rtl:space-x-reverse ltr:space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 mx-2 ${
                    currentSection === item.id
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400'
                  }`}
                >
                  {item.label}
                  {currentSection === item.id && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                  )}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                <span>{currentLang.flag}</span>
                <span className="uppercase">{currentLang.code}</span>
                <ChevronDown size={14} />
              </button>
              
              {isLangOpen && (
                <div className="absolute top-full right-0 rtl:left-0 rtl:right-auto mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLang(lang.code);
                        setIsLangOpen(false);
                      }}
                      className="w-full px-4 py-2 text-start flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className={`font-medium ${currentLang.code === lang.code ? 'text-primary-600' : 'text-slate-600 dark:text-slate-400'}`}>
                        {lang.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => onNavigate(AppSection.CONTACT)}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-600 dark:hover:bg-primary-500 dark:hover:text-white transition-all shadow-lg hover:shadow-primary-500/20 flex items-center gap-2"
            >
              <Zap size={16} />
              {content.start_free}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-bold"
              >
                <span>{currentLang.flag}</span>
                <span className="uppercase">{currentLang.code}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 focus:outline-none p-2 bg-slate-100 dark:bg-slate-800 rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200 dark:border-slate-800 animate-in slide-in-from-top-5">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-start px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                  currentSection === item.id
                    ? 'bg-primary-50 dark:bg-slate-800 text-primary-600 dark:text-primary-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="border-t border-slate-200 dark:border-slate-800 my-2 pt-2">
               <p className="px-4 text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider">Language / اللغة</p>
               <div className="grid grid-cols-4 gap-2 px-2">
                 {languages.map((lang) => (
                    <button 
                      key={lang.code}
                      onClick={() => { setLang(lang.code); setIsOpen(false); }}
                      className={`flex flex-col items-center p-2 rounded-lg ${currentLang.code === lang.code ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200' : 'bg-slate-50 dark:bg-slate-800'}`}
                    >
                       <span className="text-xl">{lang.flag}</span>
                       <span className="text-[10px] font-bold uppercase mt-1">{lang.code}</span>
                    </button>
                 ))}
               </div>
            </div>

            <button
               onClick={() => {
                onNavigate(AppSection.CONTACT);
                setIsOpen(false);
              }}
              className="block w-full text-center mt-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-4 py-3 rounded-xl text-base font-bold shadow-lg"
            >
              {content.start_free}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
import React from 'react';
import { ViewState } from '../types';
import { ArrowRight, Play, Briefcase, GraduationCap, PenTool, Star, ShieldCheck, Zap } from 'lucide-react';
import { useTranslationStore } from '../store/translationStore';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const { t, lang } = useTranslationStore();

  return (
    <div className="overflow-x-hidden text-start">
      <div className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-12 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200 dark:bg-purple-900/30 rounded-full blur-[128px] opacity-60 dark:opacity-100 animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-200 dark:bg-cyan-900/20 rounded-full blur-[128px] opacity-60 dark:opacity-100"></div>
          
          {/* Grid Overlay */}
          <div 
            className="absolute inset-0 opacity-10 dark:opacity-20 transition-opacity" 
            style={{ 
              backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 mb-20">
          
          {/* Text Content (Left/Right depending on language) */}
          <div className="flex-1 text-center md:text-start z-20 pt-10 md:pt-0">
            <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-100/50 dark:bg-cyan-900/20 backdrop-blur-md mb-6 anim-text-1">
              <span className="text-cyan-700 dark:text-cyan-400 text-sm font-bold tracking-widest uppercase">
                {t('hero.badge')}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6 brand-font drop-shadow-2xl anim-text-2">
              {t('hero.tagline1')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-600 dark:neon-text">
                {t('hero.tagline2')}
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-600 dark:from-purple-400 dark:to-pink-600">
                {t('hero.tagline3')}
              </span>
            </h1>
            
            <p className="text-slate-650 dark:text-slate-400 text-lg md:text-xl max-w-xl mb-8 leading-relaxed mx-auto md:mx-0 font-medium anim-text-3">
              {t('hero.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-12 anim-btns">
              <button 
                onClick={() => setView(ViewState.JOBS)}
                className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-white dark:text-black px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-[0_4px_14px_rgba(6,182,212,0.4)] dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer"
              >
                {t('hero.explore_jobs')} 
                <ArrowRight size={20} className={`${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
              <button 
                 onClick={() => setView(ViewState.TRAINING_CATALOG)}
                 className="w-full sm:w-auto border border-slate-350 dark:border-slate-705 hover:border-cyan-500 dark:hover:border-white text-slate-700 dark:text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all hover:bg-black/5 dark:hover:bg-white/5 backdrop-blur-sm cursor-pointer"
              >
                <GraduationCap size={22} /> 
                {t('hero.visit_academy')}
              </button>
            </div>
          </div>

          {/* Visual Element (3D Growth Icon) */}
          <div className="flex-1 h-full w-full flex items-center justify-center relative md:pt-0 pt-10">
             <div className="relative w-full max-w-[500px] aspect-square">
                {/* 3D SVG Composition */}
                <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="barGradientFront" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d946ef" />
                      <stop offset="100%" stopColor="#a21caf" />
                    </linearGradient>
                    <linearGradient id="barGradientSide" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#c026d3" />
                      <stop offset="100%" stopColor="#701a75" />
                    </linearGradient>
                    <linearGradient id="barGradientTop" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f0abfc" />
                      <stop offset="100%" stopColor="#e879f9" />
                    </linearGradient>
                    
                    <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="15" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* BAR 1 (Smallest) */}
                  <g transform="translate(50, 300)">
                    <g className="anim-stairs-1">
                      <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="url(#barGradientTop)" />
                      <path d="M0 0 L50 25 V125 L0 100 Z" fill="url(#barGradientFront)" />
                      <path d="M100 0 L50 25 V125 L100 100 Z" fill="url(#barGradientSide)" />
                    </g>
                  </g>

                  {/* BAR 2 */}
                  <g transform="translate(140, 260)">
                    <g className="anim-stairs-2">
                      <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="url(#barGradientTop)" />
                      <path d="M0 0 L50 25 V165 L0 140 Z" fill="url(#barGradientFront)" />
                      <path d="M100 0 L50 25 V165 L100 140 Z" fill="url(#barGradientSide)" />
                    </g>
                  </g>

                  {/* BAR 3 */}
                  <g transform="translate(230, 220)">
                    <g className="anim-stairs-3">
                      <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="url(#barGradientTop)" />
                      <path d="M0 0 L50 25 V205 L0 180 Z" fill="url(#barGradientFront)" />
                      <path d="M100 0 L50 25 V205 L100 180 Z" fill="url(#barGradientSide)" />
                    </g>
                  </g>

                  {/* BAR 4 (Tallest) */}
                  <g transform="translate(320, 150)">
                    <g className="anim-stairs-4">
                      <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="url(#barGradientTop)" />
                      <path d="M0 0 L50 25 V275 L0 250 Z" fill="url(#barGradientFront)" />
                      <path d="M100 0 L50 25 V275 L100 250 Z" fill="url(#barGradientSide)" />
                    </g>
                  </g>

                  {/* 3D ARROW */}
                  <g className="anim-arrow-enter" style={{ transformOrigin: 'center' }}>
                    <g className="anim-arrow-float">
                       <path d="M50 300 L320 120 L370 145 L370 180 L320 155 Z" fill="black" opacity="0.2" filter="url(#glow)" transform="translate(20, 40)" />
                       <path d="M60 280 L350 100 L350 130 L60 310 Z" fill="#0891b2" />
                       <path d="M60 280 L350 100 L370 70 L80 250 Z" fill="url(#arrowGradient)" filter="url(#glow)" />
                       <path d="M340 60 L440 80 L360 150 Z" fill="url(#arrowGradient)" />
                       <path d="M360 150 L440 80 L440 110 L360 180 Z" fill="#0891b2" />
                    </g>
                  </g>
                </svg>
             </div>
          </div>
        </div>

        {/* --- LIVE ECOSYSTEM HUB (i18n & Filtered) --- */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
              {t('hero.live_ecosystem')} {/* // ✓ updated */}
            </h3>
            <div className="flex gap-2 items-center">
              <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                {t('hero.updated_now')} {/* // ✓ updated */}
              </span>
            </div>
          </div>

          {/* Bento Grid Layout featuring Active Sections only */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Hot Job Opportunity */}
            <div 
              onClick={() => setView(ViewState.JOBS)}
              className="bg-white dark:bg-slate-900/60 backdrop-blur-md border border-slate-205 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between group cursor-pointer hover:border-cyan-500/50 hover:shadow-xl transition-all relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors"></div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <Briefcase size={24} />
                </div>
                <span className="text-[10px] font-black bg-orange-500 text-white px-2.5 py-1 rounded tracking-wider uppercase">
                  {t('hero.urgent')}
                </span>
              </div>
              <div>
                <p className="text-xs text-orange-500 font-bold mb-1 tracking-wider uppercase">
                  {t('hero.hot_job')}
                </p>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xl leading-tight group-hover:text-orange-500 transition-colors">
                  Senior Site Civil Supervisor
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono">
                  Basra Petroleum Co. • IQD 2,500,000 /mo
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-2 text-xs font-bold text-slate-805 dark:text-white group-hover:underline">
                {t('hero.apply_now')} <ArrowRight size={14} className={`${lang === 'ar' ? 'rotate-180' : ''}`} />
              </div>
            </div>

            {/* 2. Freelancer Profile */}
            <div 
              onClick={() => setView(ViewState.FREELANCE)}
              className="bg-white dark:bg-slate-900/60 backdrop-blur-md border border-slate-205 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between group cursor-pointer hover:border-cyan-500/50 hover:shadow-xl transition-all relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <PenTool size={24} />
                </div>
                <span className="text-[10px] font-black bg-purple-500 text-white px-2.5 py-1 rounded tracking-wider uppercase">
                  {t('hero.freelancer')}
                </span>
              </div>
              <div>
                <p className="text-xs text-purple-500 font-bold mb-1 tracking-wider uppercase">
                  Sarah Al-Baghdadi
                </p>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-xl leading-tight">
                  Architectural & BIM Coordinator
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono">
                  Erbil, Iraq • ⭐ 5.0 (48 Projects)
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-2 text-xs font-bold text-slate-805 dark:text-white group-hover:underline">
                {t('freelance.viewer_talents') || t('common.apply')} <ArrowRight size={14} className={`${lang === 'ar' ? 'rotate-180' : ''}`} />
              </div>
            </div>

            {/* 3. Academy Insights */}
            <div 
              onClick={() => setView(ViewState.TRAINING_CATALOG)}
              className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl p-6 text-white flex flex-col justify-between group cursor-pointer shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <GraduationCap size={24} />
                </div>
                <span className="text-[10px] font-black bg-cyan-400/20 border border-cyan-400/30 px-2.5 py-1 rounded tracking-wider uppercase">
                  ACADEMY
                </span>
              </div>
              <div>
                <p className="text-xs text-cyan-200 font-bold mb-1 tracking-wider uppercase">
                  Level Up Your Skills
                </p>
                <h4 className="font-extrabold text-white text-xl leading-snug">
                  طوّر مهاراتك مع أفضل الشركات العراقية. {/* // ✓ updated */}
                </h4>
                <p className="text-xs text-cyan-100/80 mt-2 leading-relaxed">
                  احصل على شهادات معترف بها لتعزيز ملفك المهني. {/* // ✓ updated */}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center gap-2 text-xs font-bold text-white group-hover:underline">
                {t('hero.visit_academy')} <ArrowRight size={14} className={`${lang === 'ar' ? 'rotate-180' : ''}`} />
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-text-1 { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
        .anim-text-2 { animation: fadeInUp 0.8s ease-out 0.2s forwards; opacity: 0; }
        .anim-text-3 { animation: fadeInUp 0.8s ease-out 0.4s forwards; opacity: 0; }
        .anim-btns   { animation: fadeInUp 0.8s ease-out 0.6s forwards; opacity: 0; }

        @keyframes stairsUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-stairs-1 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.1s backwards; }
        .anim-stairs-2 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.3s backwards; }
        .anim-stairs-3 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.5s backwards; }
        .anim-stairs-4 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.7s backwards; }

        @keyframes arrowSlideIn {
          0% { opacity: 0; transform: translateX(-200px) translateY(100px) scale(0.5); }
          70% { opacity: 1; transform: translateX(10px) translateY(-10px) scale(1.05); }
          100% { opacity: 1; transform: translateX(0) translateY(0) scale(1); }
        }
        .anim-arrow-enter {
          animation: arrowSlideIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.9s backwards;
        }

        .anim-arrow-float {
          animation: arrowFloat 4s ease-in-out infinite 2.1s;
        }
        @keyframes arrowFloat {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>

      {/* FOOTER VIDEO BRAND BANNER */}
      <div className="relative py-28 overflow-hidden bg-slate-900">
         <div className="absolute inset-0 w-full h-full">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="https://videos.pexels.com/video-files/854336/854336-hd_1920_1080_25fps.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[1px]"></div>
         </div>

         <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-5xl font-black mb-6 brand-font text-white leading-tight">
                {t('hero.human_centric')}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-lg md:text-xl text-slate-250 leading-relaxed font-semibold">
                {t('hero.brand_slogan')}
              </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Hero;

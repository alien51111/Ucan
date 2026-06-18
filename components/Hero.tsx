import React from 'react';
import { ViewState } from '../types';
import { ArrowRight, Play, Briefcase, ShoppingBag, Truck, Star, Zap, TrendingUp, User, Cpu, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="overflow-x-hidden">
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
          
          {/* Text Content (Left) */}
          <div className="flex-1 text-center md:text-left z-20 pt-10 md:pt-0">
            <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-100/50 dark:bg-cyan-900/20 backdrop-blur-md mb-6 anim-text-1">
              <span className="text-cyan-700 dark:text-cyan-400 text-sm font-bold tracking-widest uppercase">The Future of Iraq Business</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-tight mb-6 brand-font drop-shadow-2xl anim-text-2">
              CONNECT. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-600 dark:neon-text">BUILD.</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-600 dark:from-purple-400 dark:to-pink-600">THRIVE.</span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-xl mb-8 leading-relaxed mx-auto md:mx-0 font-medium anim-text-3">
              Ucan is the ultimate ecosystem for Iraqi entrepreneurs. From AI-powered consultancy to B2B logistics matching.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-12 anim-btns">
              <button 
                onClick={() => setView(ViewState.MARKETPLACE)}
                className="bg-cyan-500 hover:bg-cyan-400 text-white dark:text-black px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105 shadow-[0_4px_14px_rgba(6,182,212,0.4)] dark:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                EXPLORE HUB <ArrowRight size={20} />
              </button>
              <button 
                 onClick={() => setView(ViewState.AI_HUB)}
                 className="border border-slate-300 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-white text-slate-700 dark:text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 transition-all hover:bg-black/5 dark:hover:bg-white/5 backdrop-blur-sm"
              >
                <Play size={18} fill="currentColor" /> ASK AI
              </button>
            </div>

            {/* Quick Links Footer */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex gap-8 justify-center md:justify-start anim-btns">
              <div onClick={() => setView(ViewState.SCANNER)} className="cursor-pointer group">
                <p className="text-slate-500 text-xs mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 uppercase tracking-wider">Tools</p>
                <p className="text-slate-800 dark:text-white font-bold text-sm flex items-center gap-2">DOC SCANNER <ArrowRight size={14} className="text-cyan-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1"/></p>
              </div>
            </div>
          </div>

          {/* Visual Element (3D Growth Icon) */}
          <div className="flex-1 h-full w-full flex items-center justify-center relative md:pt-0 pt-10">
             <div className="relative w-full max-w-[600px] aspect-square">
                {/* 3D SVG Composition */}
                <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="barGradientFront" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d946ef" /> {/* Fuchsia 500 */}
                      <stop offset="100%" stopColor="#a21caf" /> {/* Fuchsia 700 */}
                    </linearGradient>
                    <linearGradient id="barGradientSide" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#c026d3" /> {/* Fuchsia 600 */}
                      <stop offset="100%" stopColor="#701a75" /> {/* Fuchsia 900 */}
                    </linearGradient>
                    <linearGradient id="barGradientTop" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f0abfc" /> {/* Fuchsia 300 */}
                      <stop offset="100%" stopColor="#e879f9" /> {/* Fuchsia 400 */}
                    </linearGradient>
                    
                    <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan 400 */}
                      <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan 500 */}
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="15" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* BAR 1 (Smallest) */}
                  <g transform="translate(50, 300)">
                    <g className="anim-stairs-1">
                      <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="url(#barGradientTop)" /> {/* Top */}
                      <path d="M0 0 L50 25 V125 L0 100 Z" fill="url(#barGradientFront)" /> {/* Front Left */}
                      <path d="M100 0 L50 25 V125 L100 100 Z" fill="url(#barGradientSide)" /> {/* Front Right */}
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
                       {/* Arrow Shadow */}
                       <path d="M50 300 L320 120 L370 145 L370 180 L320 155 Z" fill="black" opacity="0.2" filter="url(#glow)" transform="translate(20, 40)" />

                       {/* Arrow Body */}
                       <path d="M60 280 L350 100 L350 130 L60 310 Z" fill="#0891b2" /> {/* Side Dark */}
                       <path d="M60 280 L350 100 L370 70 L80 250 Z" fill="url(#arrowGradient)" filter="url(#glow)" /> {/* Top Bright */}
                       
                       {/* Arrow Head */}
                       <path d="M340 60 L440 80 L360 150 Z" fill="url(#arrowGradient)" />
                       <path d="M360 150 L440 80 L440 110 L360 180 Z" fill="#0891b2" />
                    </g>
                  </g>
                </svg>
             </div>
          </div>
        </div>

        {/* --- LIVE ECOSYSTEM HUB (New Creative Section) --- */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
              LIVE ECOSYSTEM
            </h3>
            <div className="flex gap-2">
              <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">UPDATED JUST NOW</span>
            </div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[500px]">
            
            {/* 1. Featured Service (Large Card) */}
            <div 
              onClick={() => setView(ViewState.SERVICES)}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              <img 
                src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop" 
                alt="Industrial Catering"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full border border-blue-400/50 flex items-center gap-1">
                  <ShieldCheck size={12} /> VERIFIED PARTNER
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-cyan-400 text-sm font-bold mb-1 tracking-wider uppercase">Top Rated Service</p>
                <h3 className="text-3xl font-black text-white leading-tight mb-2">Dijlah Industrial Catering</h3>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span>4.9 (128 Reviews)</span>
                  <span className="mx-2">•</span>
                  <span>Basra, IQ</span>
                </div>
              </div>
            </div>

            {/* 2. Hot Job (Compact) */}
            <div 
              onClick={() => setView(ViewState.JOBS)}
              className="md:col-span-1 md:row-span-1 bg-white dark:bg-slate-900/60 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between group cursor-pointer hover:border-cyan-500/50 transition-all relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors"></div>
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <Briefcase size={20} />
                </div>
                <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">URGENT</span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-tight group-hover:text-orange-500 transition-colors">Senior Site Engineer</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Basra Oil Field • $4,500/mo</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white group-hover:underline">
                Apply Now <ArrowRight size={12} />
              </div>
            </div>

            {/* 3. Market Highlight (Image based) */}
            <div 
              onClick={() => setView(ViewState.MARKETPLACE)}
              className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl bg-slate-800 border border-slate-700 cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?q=80&w=400&auto=format&fit=crop" 
                alt="Generator"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4">
                 <span className="bg-pink-600 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                   -15% OFF
                 </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="text-xs text-pink-300 font-bold mb-1">MARKET DEAL</p>
                <h4 className="text-white font-bold">500kVA CAT Generator</h4>
              </div>
            </div>

            {/* 4. AI Insight (Text/Tech) */}
            <div 
              onClick={() => setView(ViewState.AI_HUB)}
              className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white flex flex-col justify-between group cursor-pointer shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              <div className="flex items-center gap-2 opacity-80">
                <Cpu size={16} />
                <span className="text-xs font-mono tracking-wider">AI INSIGHT</span>
              </div>
              <div>
                <p className="text-lg font-bold leading-snug mb-2">Construction material costs are trending down 8% in Baghdad.</p>
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-2">
                  <div className="w-2/3 h-full bg-cyan-400 animate-[loading_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold opacity-80 group-hover:opacity-100">
                Ask Gemini <ArrowUpRight size={12} />
              </div>
            </div>

            {/* 5. Freelancer Profile (Wide) */}
            <div className="md:col-span-1 md:row-span-1 bg-white dark:bg-slate-900/60 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl p-4 flex items-center gap-4 group cursor-pointer hover:border-purple-500/50 transition-all">
               <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-slate-100 dark:border-slate-700 group-hover:border-purple-500 transition-colors">
                 <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" alt="Freelancer" className="w-full h-full object-cover" />
               </div>
               <div>
                 <div className="flex items-center gap-2 mb-1">
                   <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-[10px] font-bold px-2 py-0.5 rounded">FREELANCER</span>
                   <div className="flex text-yellow-400">
                     <Star size={10} fill="currentColor" />
                     <Star size={10} fill="currentColor" />
                     <Star size={10} fill="currentColor" />
                     <Star size={10} fill="currentColor" />
                     <Star size={10} fill="currentColor" />
                   </div>
                 </div>
                 <h4 className="font-bold text-slate-900 dark:text-white">Sarah Al-Baghdadi</h4>
                 <p className="text-xs text-slate-500 dark:text-slate-400">Architectural Design • Erbil</p>
               </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        /* TEXT ANIMATIONS */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-text-1 { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
        .anim-text-2 { animation: fadeInUp 0.8s ease-out 0.2s forwards; opacity: 0; }
        .anim-text-3 { animation: fadeInUp 0.8s ease-out 0.4s forwards; opacity: 0; }
        .anim-btns   { animation: fadeInUp 0.8s ease-out 0.6s forwards; opacity: 0; }

        /* ICON ANIMATIONS - STAIRS */
        @keyframes stairsUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-stairs-1 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.1s backwards; }
        .anim-stairs-2 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.3s backwards; }
        .anim-stairs-3 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.5s backwards; }
        .anim-stairs-4 { animation: stairsUp 0.8s cubic-bezier(0.17, 0.67, 0.83, 0.67) 0.7s backwards; }

        /* ICON ANIMATIONS - ARROW */
        @keyframes arrowSlideIn {
          0% { opacity: 0; transform: translateX(-200px) translateY(100px) scale(0.5); }
          70% { opacity: 1; transform: translateX(10px) translateY(-10px) scale(1.05); }
          100% { opacity: 1; transform: translateX(0) translateY(0) scale(1); }
        }
        .anim-arrow-enter {
          animation: arrowSlideIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.9s backwards;
        }

        /* EXISTING FLOAT ANIMATION */
        .anim-arrow-float {
          animation: arrowFloat 4s ease-in-out infinite 2.1s; /* Start floating after entrance finishes */
        }
        @keyframes arrowFloat {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
        
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

      {/* VIDEO BACKGROUND WITH VISIONARY TEXT */}
      <div className="relative py-32 overflow-hidden bg-slate-900">
         
         {/* Background Video */}
         <div className="absolute inset-0 w-full h-full">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="https://videos.pexels.com/video-files/854336/854336-hd_1920_1080_25fps.mp4" type="video/mp4" />
              <source src="https://www.pexels.com/download/video/854336/" type="video/mp4" />
            </video>
            {/* Overlay Gradient for text readability */}
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]"></div>
         </div>

         <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <div className="animate-slide-right">
              <h2 className="text-3xl md:text-5xl font-black mb-6 brand-font text-white leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">HUMAN-CENTRIC</span> INTELLIGENCE
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-medium drop-shadow-md">
                Technology that sees what you see. Ucan combines the intuition of human business with the precision of AI, giving you a vision for growth that is both powerful and personal.
              </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Hero;
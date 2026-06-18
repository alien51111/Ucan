import React, { useState, useEffect } from 'react';

export interface FloatingImage {
  src: string;
  alt: string;
  position: 'left' | 'right' | 'bottom';
  glowColor: string; // e.g., 'rgba(34,211,238,0.3)'
  useCardMask?: boolean;
}

interface FloatingImageHeroProps {
  title: string;
  subtitle: string;
  images: FloatingImage[];
  titleClassName?: string;
}

const FloatingImageHero: React.FC<FloatingImageHeroProps> = ({
  title,
  subtitle,
  images,
  titleClassName = ""
}) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const leftImg = images.find((img) => img.position === 'left');
  const rightImg = images.find((img) => img.position === 'right');
  const bottomImg = images.find((img) => img.position === 'bottom');

  const renderImageContent = (img: FloatingImage) => {
    const shadowStyle = {
      filter: `drop-shadow(0 20px 40px ${img.glowColor})`
    };

    if (img.useCardMask) {
      return (
        <div 
          className="w-full h-full rounded-full border-[6px] md:border-[10px] border-white dark:border-slate-900 overflow-hidden shadow-2xl bg-white dark:bg-slate-950 transition-transform duration-500 hover:scale-105"
          style={shadowStyle}
        >
          <img 
            src={img.src} 
            alt={img.alt} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      );
    }

    return (
      <img 
        src={img.src} 
        alt={img.alt} 
        className="w-full h-full object-contain filter contrast-125"
        style={shadowStyle}
        referrerPolicy="no-referrer"
      />
    );
  };

  return (
    <div className="relative pt-12 pb-24 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[500px]">
      
      {/* Background Gradient Blobs as described in the specifications */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-cyan-400/10 dark:bg-cyan-500/5 blur-[80px]" />
        <div className="absolute top-[25%] right-[10%] w-72 h-72 rounded-full bg-pink-400/10 dark:bg-pink-500/5 blur-[80px]" />
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blue-400/10 dark:bg-blue-500/5 blur-[85px]" />
      </div>

      {/* Animated Floating Items */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Left Floating Image */}
        {leftImg && (
          <div className="absolute top-20 -left-10 md:left-[5%] w-44 h-44 md:w-56 md:h-56 z-0 opacity-0 animate-enter-left">
            <div className="w-full h-full animate-float-slow">
              {renderImageContent(leftImg)}
            </div>
          </div>
        )}

        {/* Right Floating Image */}
        {rightImg && (
          <div className="absolute top-32 -right-10 md:right-[5%] w-36 h-48 md:w-48 md:h-64 z-0 opacity-0 animate-enter-right">
            <div className="w-full h-full animate-float">
              {renderImageContent(rightImg)}
            </div>
          </div>
        )}

        {/* Bottom Floating Image */}
        {bottomImg && (
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-20 w-56 h-44 md:w-80 md:h-64 z-0 opacity-0 animate-enter-bottom blur-[1px]">
            <div className="w-full h-full animate-float-delayed">
              {renderImageContent(bottomImg)}
            </div>
          </div>
        )}
      </div>

      <div 
        className="relative z-10 text-center transition-all duration-1000 transform" 
        style={{ 
          opacity: showContent ? 1 : 0, 
          transform: showContent ? 'translateY(0)' : 'translateY(20px)' 
        }}
      >
        <h2 className={`text-5xl md:text-8xl font-black mb-6 brand-font text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-400 dark:to-white drop-shadow-sm tracking-tighter uppercase ${titleClassName}`}>
          {title}
        </h2>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium backdrop-blur-md bg-white/30 dark:bg-slate-900/30 py-4 px-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      <style>{`
        @keyframes enterLeft {
          0% { opacity: 0; transform: translateX(-150px) rotate(-15deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0); }
        }
        @keyframes enterRight {
          0% { opacity: 0; transform: translateX(150px) rotate(15deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0); }
        }
        @keyframes enterBottom {
          0% { opacity: 0; transform: translate(-50%, 150px); }
          100% { opacity: 1; transform: translate(-50%, 80px); }
        }
        
        .animate-enter-left { animation: enterLeft 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-enter-right { animation: enterRight 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s forwards; }
        .animate-enter-bottom { animation: enterBottom 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s forwards; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float 8s ease-in-out infinite; }
        .animate-float-delayed { animation: float 7s ease-in-out infinite 1s; }
      `}</style>
    </div>
  );
};

export default FloatingImageHero;

import React, { useState } from 'react';
import { Download, RefreshCw, Loader2, Image as ImageIcon, Sparkles, FileImage } from 'lucide-react';
import Logo from './Logo';
import { generateLogo } from '../services/geminiService';

const BrandStudio: React.FC = () => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Futuristic prompt for the platform logo
    const prompt = "A futuristic 3D logo for a business platform called 'Ucan'. The logo should be a stylized letter 'U' made of glowing cyan and blue neon glass, floating in a dark tech environment. Cyberpunk aesthetic, high quality, 8k resolution, cinematic lighting, sharp details.";
    
    const result = await generateLogo(prompt);
    setGeneratedImage(result);
    setIsGenerating(false);
  };

  const downloadSvg = () => {
    const svgData = document.querySelector('#official-logo svg')?.outerHTML;
    if (svgData) {
      const blob = new Blob([svgData], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ucan-logo.svg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const downloadPng = () => {
    const svgElement = document.querySelector('#official-logo svg');
    if (svgElement) {
      // Serialize the SVG
      const serializer = new XMLSerializer();
      let svgData = serializer.serializeToString(svgElement);
      
      // Ensure specific dimensions for the render
      if (!svgData.includes('width=')) {
        svgData = svgData.replace('<svg', '<svg width="1024" height="1024"');
      }

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      // Set high resolution for the PNG
      canvas.width = 1024;
      canvas.height = 1024;

      img.onload = () => {
        if (ctx) {
            ctx.drawImage(img, 0, 0, 1024, 1024);
            const link = document.createElement('a');
            link.download = 'ucan-logo.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
      };
      
      // Load SVG into image
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-6xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 brand-font text-white">
          BRAND <span className="text-cyan-400">STUDIO</span>
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Manage your platform identity. View the official vector assets or use Ucan AI to generate high-fidelity 3D concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Official Identity Section */}
        <div className="glass-panel p-8 rounded-2xl border border-slate-700 flex flex-col items-center justify-between min-h-[400px]">
          <div className="w-full">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span> Official Identity
            </h3>
            <p className="text-xs text-slate-500 mb-8">Download Scalable Vector (SVG) or High-Res PNG</p>
          </div>

          <div id="official-logo" className="w-48 h-48 md:w-64 md:h-64 relative neon-glow">
            <Logo className="w-full h-full drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          </div>

          <div className="w-full mt-8 grid grid-cols-2 gap-3">
            <button 
              onClick={downloadSvg}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors text-sm"
            >
              <Download size={16} /> SVG
            </button>
            <button 
              onClick={downloadPng}
              className="bg-cyan-900/40 hover:bg-cyan-800/40 border border-cyan-700/50 text-cyan-100 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors text-sm"
            >
              <FileImage size={16} /> PNG
            </button>
          </div>
        </div>

        {/* AI Generator Section */}
        <div className="glass-panel p-8 rounded-2xl border border-cyan-900/50 flex flex-col items-center justify-between min-h-[400px] relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none"></div>
           
           <div className="w-full z-10">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-purple-400" /> AI Concept Generator
            </h3>
            <p className="text-xs text-slate-500 mb-8">Powered by Gemini Vision</p>
          </div>

          <div className="flex-1 flex items-center justify-center w-full z-10">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-4 animate-pulse">
                <Loader2 size={48} className="text-cyan-400 animate-spin" />
                <p className="text-sm text-cyan-400 tracking-widest font-mono">RENDERING 3D ASSETS...</p>
              </div>
            ) : generatedImage ? (
              <div className="relative group w-full h-full max-h-64 flex items-center justify-center">
                 <img src={generatedImage} alt="Generated Logo" className="max-h-64 rounded-lg shadow-2xl border border-white/10" />
              </div>
            ) : (
              <div className="text-slate-600 flex flex-col items-center">
                <ImageIcon size={64} className="mb-4 opacity-50" />
                <p className="text-sm">No concept generated yet.</p>
              </div>
            )}
          </div>

          <div className="w-full mt-8 z-10 flex gap-3">
             <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] disabled:opacity-50"
            >
              <RefreshCw size={18} className={isGenerating ? "animate-spin" : ""} />
              {generatedImage ? 'REGENERATE' : 'GENERATE 3D RENDER'}
            </button>
            {generatedImage && (
              <a 
                href={generatedImage} 
                download="ucan-ai-logo.png"
                className="px-4 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white rounded-lg flex items-center justify-center"
              >
                <Download size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandStudio;
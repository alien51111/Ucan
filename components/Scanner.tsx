import React, { useRef, useState, useCallback } from 'react';
import { Camera, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { scanDocument } from '../services/geminiService';

const Scanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      setError("Unable to access camera. Please allow permissions.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const captureAndAnalyze = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsScanning(true);
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const base64 = canvas.toDataURL('image/jpeg', 0.7).split(',')[1];
      
      const result = await scanDocument(base64);
      setScanResult(result);
      stopCamera();
    }
    setIsScanning(false);
  }, [stream]);

  return (
    <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto min-h-screen flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 mb-2 brand-font">
          SMART DOC ENGINE
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Point your camera at business cards, invoices, or contracts.
          <br />
          Our AI will extract the data instantly.
        </p>
      </div>

      <div className="relative w-full max-w-lg aspect-[3/4] md:aspect-video bg-white dark:bg-slate-900/50 rounded-2xl overflow-hidden border-2 border-dashed border-cyan-500/30 flex flex-col items-center justify-center shadow-2xl dark:shadow-[0_0_30px_rgba(6,182,212,0.1)]">
        {/* Decorative Scanner Lines */}
        {stream && !scanResult && (
           <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
             <div className="w-full h-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee] absolute top-0 animate-[scan_3s_ease-in-out_infinite]"></div>
             <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-500"></div>
             <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-500"></div>
             <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-500"></div>
             <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-500"></div>
           </div>
        )}

        {!stream && !scanResult && (
          <div className="text-center p-6">
            <div className="w-20 h-20 bg-cyan-100 dark:bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-cyan-600 dark:text-cyan-400">
              <Camera size={40} />
            </div>
            <button 
              onClick={startCamera}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-md font-bold transition-all dark:neon-glow shadow-lg shadow-cyan-500/20"
            >
              ACTIVATE CAMERA
            </button>
            {error && <p className="text-red-500 dark:text-red-400 mt-4 text-sm"><AlertTriangle size={14} className="inline mr-1"/>{error}</p>}
          </div>
        )}

        {stream && !scanResult && (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
        )}

        {scanResult && (
          <div className="absolute inset-0 bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm p-8 overflow-y-auto text-left w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-green-600 dark:text-green-400 flex items-center gap-2">
                <CheckCircle size={20} /> Analysis Complete
              </h3>
              <button 
                onClick={() => { setScanResult(null); startCamera(); }}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
              >
                <RefreshCw size={20} />
              </button>
            </div>
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap font-mono text-slate-700 dark:text-cyan-100 text-sm leading-relaxed bg-slate-100 dark:bg-transparent p-4 rounded-lg">
                {scanResult}
              </pre>
            </div>
            <div className="mt-8 flex gap-3">
              <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded text-sm font-bold shadow-md">SAVE TO CONTACTS</button>
              <button className="flex-1 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-white py-2 rounded text-sm font-bold">EXPORT JSON</button>
            </div>
          </div>
        )}
      </div>

      {stream && !scanResult && (
        <button 
          onClick={captureAndAnalyze}
          disabled={isScanning}
          className="mt-8 w-20 h-20 rounded-full border-4 border-white/20 bg-white/10 flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
        >
           <div className={`w-16 h-16 rounded-full ${isScanning ? 'bg-red-500 animate-pulse' : 'bg-white'}`}></div>
        </button>
      )}

      {/* Hidden Canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />
      
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Scanner;
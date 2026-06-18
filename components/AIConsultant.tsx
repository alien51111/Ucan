import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, User, Loader2 } from 'lucide-react';
import { ChatMessage, UserRole } from '../types';
import { getBusinessAdvice } from '../services/geminiService';

interface AIConsultantProps {
  userRole: UserRole;
}

const AIConsultant: React.FC<AIConsultantProps> = ({ userRole }) => {
  const isCompany = userRole === 'COMPANY' || userRole === 'BUSINESS_OWNER';
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message
  useEffect(() => {
    const welcomeText = isCompany 
      ? "Greetings. I am Ucan AI. How can I assist you in expanding your business in Iraq today? I can analyze market trends, suggest B2B partners, or help with legal requirements."
      : "Hello! I am your AI Career Coach. How can I help you land your next role? I can review your resume keypoints, suggest interview strategies, or find skill gaps.";
    
    setMessages([{ role: 'model', text: welcomeText }]);
  }, [userRole]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Contextualize prompt based on role
    const contextPrefix = isCompany 
      ? "As a Business Consultant for the Iraqi market: " 
      : "As a Career Coach for the Iraqi job market: ";

    const aiResponseText = await getBusinessAdvice(contextPrefix + input);
    
    const aiMsg: ChatMessage = { role: 'model', text: aiResponseText };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="pt-24 pb-4 h-screen flex flex-col max-w-5xl mx-auto px-4">
      <div className="flex-1 glass-panel rounded-2xl border border-white/30 dark:border-cyan-500/20 overflow-hidden flex flex-col shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Header */}
        <div className="p-4 bg-white/50 dark:bg-slate-900/60 border-b border-white/20 dark:border-white/5 flex items-center gap-3 backdrop-blur-sm">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${isCompany ? 'from-cyan-500 to-blue-600' : 'from-purple-500 to-pink-600'} flex items-center justify-center shadow-lg text-white`}>
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-white brand-font tracking-wide">
              {isCompany ? 'UCAN BUSINESS INTELLIGENCE' : 'UCAN CAREER COACH'}
            </h3>
            <p className="text-xs text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              ONLINE - GEMINI PRO
            </p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-transparent">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm ${
                  msg.role === 'user' ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-white' : 'bg-cyan-100 dark:bg-cyan-900/50 border border-cyan-200 dark:border-cyan-500/30'
                }`}>
                  {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} className="text-cyan-600 dark:text-cyan-400" />}
                </div>
                
                <div className={`p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-cyan-100 dark:bg-cyan-900/50 border border-cyan-200 dark:border-cyan-500/30 flex-shrink-0 flex items-center justify-center">
                  <Sparkles size={14} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 rounded-tl-none flex items-center gap-2 shadow-sm">
                  <Loader2 size={16} className="animate-spin text-cyan-600 dark:text-cyan-400" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">Analyzing...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-slate-900/80 border-t border-slate-200 dark:border-white/5">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isCompany ? "Ask about market trends, contracts, or suppliers..." : "Ask about resume tips, interview prep, or career paths..."}
              className="w-full bg-slate-100 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700 focus:border-cyan-500 rounded-xl py-4 pl-4 pr-12 text-slate-900 dark:text-white outline-none placeholder-slate-500 transition-all shadow-inner"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
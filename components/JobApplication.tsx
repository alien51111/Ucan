import React, { useState } from 'react';
import { ArrowLeft, Upload, CheckCircle, Briefcase, MapPin, Send, ThumbsUp } from 'lucide-react';
import { JobListing } from '../types';

interface JobApplicationProps {
  job: JobListing | null;
  onBack: () => void;
}

const JobApplication: React.FC<JobApplicationProps> = ({ job, onBack }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (!job) return null;

  if (isSuccess) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-2xl mx-auto min-h-screen flex flex-col items-center justify-center text-center animate-fade-in relative overflow-hidden">
        
        {/* Background Burst Effect */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
           <div className="w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse"></div>
        </div>

        {/* Robot & Like Animation */}
        <div className="relative w-64 h-64 mb-8 z-10">
           {/* Robot Image with Mask */}
           <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/20 dark:border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.3)] bg-gradient-to-b from-cyan-900/10 to-blue-900/10 backdrop-blur-sm relative">
             <img 
               src="https://images.unsplash.com/photo-1535378437327-1e545811a140?q=80&w=600&auto=format&fit=crop" 
               alt="Happy Robot"
               className="w-full h-full object-cover transform scale-110 hover:scale-125 transition-transform duration-700"
             />
           </div>

           {/* Floating Like Button */}
           <div className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-900 p-4 rounded-full border-4 border-cyan-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)] animate-bounce z-20">
              <ThumbsUp size={40} className="text-cyan-600 dark:text-cyan-400 fill-cyan-100 dark:fill-cyan-900" />
           </div>

           {/* Decorative Orbit */}
           <div className="absolute inset-0 rounded-full border border-cyan-400/30 border-dashed animate-[spin_10s_linear_infinite]"></div>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 brand-font tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">APPLICATION</span> RECEIVED!
        </h2>
        
        <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-md text-lg leading-relaxed">
          The team at <span className="font-bold text-slate-900 dark:text-white">{job.company}</span> has your details. Good luck!
        </p>

        <button 
          onClick={onBack}
          className="bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-cyan-50 text-white dark:text-slate-900 px-10 py-4 rounded-xl font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
        >
          RETURN TO JOBS
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-4xl mx-auto min-h-screen">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors mb-8 font-medium"
      >
        <ArrowLeft size={18} /> Back to Job Listings
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Job Summary Sidebar */}
        <div className="md:col-span-1">
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 sticky top-24">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg">
              {job.company.substring(0, 2).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{job.title}</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 font-medium">{job.company}</p>
            
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-700/50">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <MapPin size={16} className="text-cyan-600 dark:text-cyan-400" />
                {job.location}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Briefcase size={16} className="text-purple-600 dark:text-purple-400" />
                {job.type}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="font-bold text-green-600 dark:text-green-400">$</span>
                {job.salary}
              </div>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <div className="md:col-span-2">
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl dark:shadow-[0_0_40px_rgba(0,0,0,0.2)]">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 brand-font">Submit Application</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                    placeholder="+964 7XX XXX XXXX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Cover Letter</label>
                <textarea 
                  rows={4}
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-colors resize-none"
                  placeholder="Tell us why you are a good fit for this role..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Resume / CV</label>
                <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-cyan-500 transition-colors cursor-pointer bg-slate-50/50 dark:bg-slate-950/30">
                  <Upload size={32} className="text-slate-400 mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Drag & drop your file here or <span className="text-cyan-600 dark:text-cyan-400">browse</span></p>
                  <p className="text-xs text-slate-400 mt-1">PDF, DOCX up to 10MB</p>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'SENDING APPLICATION...' : <><Send size={18} /> SUBMIT APPLICATION</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobApplication;
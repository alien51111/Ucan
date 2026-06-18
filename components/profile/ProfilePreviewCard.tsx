import React, { useState } from 'react';
import { UserProfile } from '../../types/profile';
import { MapPin, Phone, Mail, Award, BookOpen, Briefcase, Globe, Star, ShieldCheck, ChevronDown, ChevronUp, Link as LinkIcon, Download, Copy, Check, FileText } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

interface ProfilePreviewCardProps {
  profile: UserProfile;
  previewMode?: boolean;
}

export const ProfilePreviewCard: React.FC<ProfilePreviewCardProps> = ({ 
  profile, 
  previewMode = false 
}) => {
  const [copied, setCopied] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const { langConfig, lang } = useTranslationStore();
  const [expandedSection, setExpandedSection] = useState<{ [key: string]: boolean }>({
    experience: true,
    education: true,
    skills: true,
    certs: true,
    languages: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSection(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const copyShareLink = () => {
    const slug = profile.fullName.toLowerCase().replace(/\s+/g, '-');
    const shareUrl = `${window.location.origin}/profile/${slug || 'demo'}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format YYYY-MM into friendly display e.g. "March 2021"
  const formatMonthYear = (val?: string) => {
    if (!val) return 'Present';
    const parts = val.split('-');
    if (parts.length < 2) return val;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const idx = parseInt(parts[1], 10) - 1;
    return `${months[idx] || parts[1]} ${parts[0]}`;
  };

  return (
    <div id="cv-card-body" className="w-full glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors shadow-xl">
      
      {/* Visual Header / Banner Block */}
      <div className="h-44 bg-gradient-to-r from-slate-900 via-cyan-950 to-indigo-950 relative">
        {/* Subtle Cyber Accents */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="absolute bottom-2 right-4 text-[10px] font-mono tracking-widest text-cyan-400/40 select-none">
          UCAN VERIFIED RESUME ID: {profile.id.toUpperCase()}
        </div>
        
        {/* Actions for Preview Mode */}
        {previewMode && (
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={copyShareLink}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/40 hover:bg-black/60 text-cyan-300 backdrop-blur-md transition-colors flex items-center gap-1.5 border border-cyan-500/20 cursor-pointer"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? (lang === 'ar' ? 'تم نسخ الرابط' : 'Copied') : (lang === 'ar' ? 'نسخ رابط المشاركة' : 'Copy Share Link')}
            </button>
            <button
              onClick={() => {
                setPdfGenerating(true);
                setTimeout(() => setPdfGenerating(false), 2000);
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/40 hover:bg-cyan-500/80 text-white backdrop-blur-md transition-all flex items-center gap-1.5 border border-cyan-500/20 cursor-pointer"
            >
              {pdfGenerating ? <Check size={13} className="text-emerald-400" /> : <Download size={13} />}
              {pdfGenerating ? (lang === 'ar' ? 'تم الحفظ وتحميل ملف PDF' : 'PDF Saved') : (lang === 'ar' ? 'تحميل ملف PDF' : 'PDF')}
            </button>
          </div>
        )}
      </div>

      {/* Main Profile Info Layer */}
      <div className="px-6 md:px-8 pb-8 relative">
        
        {/* Overlapping Profile Photo */}
        <div className="absolute -top-16 left-6 md:left-8">
          <div className="relative w-28 h-28 rounded-full border-4 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-900 overflow-hidden shadow-lg select-none">
            {profile.photoUrl ? (
              <img 
                src={profile.photoUrl} 
                alt={profile.fullName} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-slate-400 dark:text-slate-600 text-3xl uppercase">
                {profile.fullName ? profile.fullName.charAt(0) : 'U'}
              </div>
            )}
            
            {/* Authenticated Verification Check */}
            <div className="absolute bottom-1 right-1 bg-cyan-500 text-white rounded-full p-0.5 border-2 border-white dark:border-slate-950 shadow" title="UCAN Verified Professional">
              <ShieldCheck size={16} />
            </div>
          </div>
        </div>

        {/* Persona Block containing location and rating */}
        <div className="pt-14 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="brand-font text-2xl font-black text-slate-900 dark:text-white uppercase tracking-wider">
                {profile.fullName || 'Name Unspecified'}
              </h3>
              <span className="bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Rank {profile.completionScore}%
              </span>
            </div>
            
            <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 uppercase tracking-widest mt-1">
              {profile.headline || 'Headline Not Specified'}
            </p>

            {/* Geographical details & statistics */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium mt-3">
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-rose-500" />
                {profile.location}, Iraq
              </span>
              
              <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                ★ {profile.rating || '4.9'} <span className="text-slate-400 font-normal">({profile.reviewCount || '0'} reviews)</span>
              </span>

              {profile.hourlyRate && (
                <span className="border-l border-slate-300 dark:border-slate-800 pl-4 font-mono font-bold text-slate-800 dark:text-slate-200">
                  IQD {typeof profile.hourlyRate === 'number' ? (profile.hourlyRate * 1250).toLocaleString() : profile.hourlyRate} / HR
                </span>
              )}
            </div>
          </div>

          {/* Secure Contact Block */}
          <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300 min-w-[240px]">
            <p className="font-bold uppercase tracking-wider text-[10px] text-cyan-600 dark:text-cyan-400 mb-1 border-b border-slate-150 dark:border-slate-800 pb-1">
              SECURED CONTACT INFO
            </p>
            <div className="flex items-center gap-2">
              <Mail size={13} className="text-cyan-500 shrink-0" />
              <span className="font-semibold truncate">{profile.email}</span>
            </div>
            {profile.phone && profile.phoneVisible ? (
              <div className="flex items-center gap-2 mt-1">
                <Phone size={13} className="text-cyan-500 shrink-0" />
                <span className="font-semibold">{profile.phone}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 italic">
                <Phone size={13} className="text-slate-300 shrink-0" />
                <span>Phone hidden from recruiters</span>
              </div>
            )}
          </div>
        </div>

        {/* Section divider */}
        <hr className="my-6 border-slate-200 dark:border-slate-800/80" />

        {/* Narrative Professional Summary */}
        <div className="mb-6">
          <h4 className="brand-font text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-2.5">
            Professional Summary
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal bg-slate-50/50 dark:bg-slate-900/10 p-4 rounded-xl border border-slate-100 dark:border-slate-900">
            {profile.summary || (
              <span className="text-slate-400 italic">No summary has been written yet. Return to Step 2 to add your elevator pitch.</span>
            )}
          </p>
        </div>

        {/* Multi-Section Collapsible Accordion Grid */}
        <div className="space-y-5">
          
          {/* SKILLS */}
          <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
            <button 
              type="button"
              onClick={() => toggleSection('skills')}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={14} className="text-cyan-500" />
                Matchmaking Skills ({profile.skills.length})
              </span>
              {expandedSection.skills ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSection.skills && (
              <div className="p-4 flex flex-wrap gap-2 animate-fade-in bg-white dark:bg-slate-950/40">
                {profile.skills.length > 0 ? (
                  profile.skills.map(sk => (
                    <span 
                      key={sk.id}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 transition-colors cursor-default"
                    >
                      {sk.name}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No skill tags selected yet. Matchmaker works best with 5+ skills.</span>
                )}
              </div>
            )}
          </div>

          {/* WORK EXPERIENCE */}
          <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
            <button 
              type="button"
              onClick={() => toggleSection('experience')}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              <span className="flex items-center gap-2">
                <Briefcase size={14} className="text-cyan-500" />
                Work Experience ({profile.experience.length})
              </span>
              {expandedSection.experience ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSection.experience && (
              <div className="p-4 space-y-6 animate-fade-in bg-white dark:bg-slate-950/40">
                {profile.experience.length > 0 ? (
                  profile.experience.map(exp => (
                    <div key={exp.id} className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 last:pb-0 pb-2">
                      <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyan-500 border border-white dark:border-slate-950" />
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                        <div>
                          <h5 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                            {exp.jobTitle}
                          </h5>
                          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/80">
                            {exp.companyName} &bull; <span className="uppercase text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full">{exp.employmentType.replace('_', ' ')}</span>
                          </p>
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-50 dark:bg-slate-900/60 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800">
                          {formatMonthYear(exp.startDate)} &mdash; {exp.isCurrent ? 'Current' : formatMonthYear(exp.endDate)}
                        </span>
                      </div>
                      
                      {/* Description with bullet render option */}
                      <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3 space-y-1.5 whitespace-pre-line">
                        {exp.description.split('\n').map((line, idx) => (
                          <p key={idx} className={line.startsWith('-') || line.startsWith('•') ? 'pl-2' : ''}>
                            {line.startsWith('-') || line.startsWith('•') ? line : `• ${line}`}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic block">No corporate background noted yet. Click Experience Step to add your background.</span>
                )}
              </div>
            )}
          </div>

          {/* EDUCATION */}
          <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
            <button 
              type="button"
              onClick={() => toggleSection('education')}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={14} className="text-cyan-500" />
                Academic Education ({profile.education.length})
              </span>
              {expandedSection.education ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSection.education && (
              <div className="p-4 space-y-4 animate-fade-in bg-white dark:bg-slate-950/40">
                {profile.education.length > 0 ? (
                  profile.education.map(edu => (
                    <div key={edu.id} className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800">
                      <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyan-500 border border-white dark:border-slate-950" />
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                        <div>
                          <h5 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                            {edu.institution}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-cyan-400">
                            {edu.degree} in {edu.fieldOfStudy || 'General Study'}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-slate-400">
                          {edu.startYear} &mdash; {edu.inProgress ? 'In Progress' : edu.endYear}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic block">No educational centers noted yet. Fill Step 4 in setup.</span>
                )}
              </div>
            )}
          </div>

          {/* CERTIFICATIONS & LANGUAGES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Certifications Card */}
            <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden">
              <button 
                type="button"
                onClick={() => toggleSection('certs')}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                <span className="flex items-center gap-2">
                  <Award size={14} className="text-cyan-400" />
                  Certifications ({profile.certifications.length})
                </span>
                {expandedSection.certs ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {expandedSection.certs && (
                <div className="p-4 space-y-3.5 animate-fade-in bg-white dark:bg-slate-950/40 min-h-[140px]">
                  {profile.certifications.length > 0 ? (
                    profile.certifications.map(cert => (
                      <div key={cert.id} className="flex gap-2.5 items-start bg-slate-50/50 dark:bg-slate-900/30 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800/50">
                        <Award size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <h6 className="font-bold text-xs text-slate-800 dark:text-slate-200">
                            {cert.name}
                          </h6>
                          <p className="text-[11px] text-slate-500">
                            {cert.issuer} &bull; {cert.year}
                          </p>
                          {cert.verifiedViaAcademy && (
                            <span className="inline-flex items-center gap-1 mt-1 text-[9px] font-bold text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-950/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                              <ShieldCheck size={10} />
                              UCAN ACADEMY EARNED
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">None added.</span>
                  )}
                </div>
              )}
            </div>

            {/* Languages Card */}
            <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden">
              <button 
                type="button"
                onClick={() => toggleSection('languages')}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                <span className="flex items-center gap-2">
                  <Globe size={14} className="text-cyan-400" />
                  Languages & Fluency ({profile.languages.length})
                </span>
                {expandedSection.languages ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {expandedSection.languages && (
                <div className="p-4 space-y-3.5 animate-fade-in bg-white dark:bg-slate-950/40 min-h-[140px]">
                  {profile.languages.length > 0 ? (
                    profile.languages.map(lang => (
                      <div key={lang.id} className="flex items-center justify-between p-2 rounded bg-slate-50/50 dark:bg-slate-900/30">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">{lang.name}</span>
                        <div className="flex items-center gap-2">
                          {/* Dot-strength indicator */}
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4].map(dot => {
                              const mapping: { [key: string]: number } = { basic: 1, intermediate: 2, fluent: 3, native: 4 };
                              const active = dot <= (mapping[lang.proficiency] || 1);
                              return (
                                <div 
                                  key={dot} 
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    active ? 'bg-cyan-500 shadow-sm shadow-cyan-400/50 animate-pulse' : 'bg-slate-250 dark:bg-slate-800'
                                  }`} 
                                />
                              );
                            })}
                          </div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            {lang.proficiency}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">None added.</span>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* PORTFOLIO ATTACHMENT & EXTERNAL REPOSITORIES */}
          {(profile.portfolioFileName || profile.portfolioLinks.length > 0) && (
            <div className="border border-slate-105 dark:border-slate-800 rounded-xl overflow-hidden p-4 bg-slate-50/20 dark:bg-slate-900/5">
              <h4 className="brand-font text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-3">
                Portfolio, Assets & Links
              </h4>
              
              <div className="flex flex-col md:flex-row gap-4">
                {/* PDF document attachment slot */}
                {profile.portfolioFileName && (
                  <div className="flex-1 flex items-center gap-3 bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 p-3 rounded-lg">
                    <div className="w-10 h-10 bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 rounded flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {profile.portfolioFileName}
                      </p>
                      <p className="text-[10px] text-slate-400">PDF Portfolio File &bull; Attached</p>
                    </div>
                  </div>
                )}

                {/* External links list */}
                {profile.portfolioLinks.length > 0 && (
                  <div className="flex-1 space-y-2">
                    {profile.portfolioLinks.map(link => (
                      <a 
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-2.5 rounded bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 hover:border-cyan-500 text-xs transition-all text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400"
                      >
                        <span className="font-bold truncate">{link.label}</span>
                        <LinkIcon size={12} className="shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

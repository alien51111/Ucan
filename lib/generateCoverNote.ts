// TODO: Replace with real AI API call when backend is ready

interface CoverNoteParams {
  jobTitle: string;
  companyName: string;
  professionalTitle: string;
  skills: string[];
  cvLanguage: 'ar' | 'en';
}

export async function generateCoverNote(params: CoverNoteParams): Promise<string> {
  const { jobTitle, companyName, professionalTitle, skills, cvLanguage } = params;
  const topSkills = skills.slice(0, 3).join(', ');

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (cvLanguage === 'ar') {
    return `أنا ${professionalTitle} بخبرة عملية في ${topSkills || 'مجال تخصصي'}. أؤمن أن مهاراتي تتوافق بشكل ممتاز مع متطلبات وظيفة "${jobTitle}" في ${companyName}. يسعدني إضافة قيمة حقيقية لفريقكم من خلال خبرتي العملية والالتزام بجودة العمل. أتطلع لفرصة مناقشة كيف يمكنني المساهمة في نجاح مشاريعكم.`;
  }

  return `As a ${professionalTitle} with hands-on experience in ${topSkills || 'my field'}, I believe my skills align well with the "${jobTitle}" role at ${companyName}. I am confident I can add meaningful value to your team through practical expertise and a strong commitment to quality. I look forward to discussing how I can contribute to your projects' success.`;
}

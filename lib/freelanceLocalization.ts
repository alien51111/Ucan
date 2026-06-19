import { Proposal } from './mock-data/freelanceMarket';

export function getLocalizedCoverLetter(proposal: Proposal, lang: string): string {
  return lang === 'ar' && proposal.coverLetterAr ? proposal.coverLetterAr : proposal.coverLetter;
}

export function getLocalizedFreelancerTitle(proposal: Proposal, lang: string): string {
  return lang === 'ar' && proposal.freelancerTitleAr ? proposal.freelancerTitleAr : proposal.freelancerTitle;
}

export function getProposalStatusLabel(
  status: Proposal['status'],
  t: (ar: string, en: string) => string
): string {
  switch (status) {
    case 'accepted':
      return t('مقبول', 'ACCEPTED');
    case 'declined':
    case 'rejected':
      return t('مرفوض', 'DECLINED');
    default:
      return t('قيد المراجعة', 'PENDING');
  }
}

export function formatCalendarDays(days: number, t: (ar: string, en: string) => string): string {
  return t(`${days} يوماً تقويمياً`, `${days} Calendar Days`);
}

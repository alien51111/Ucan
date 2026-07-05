export type SubscriptionPlanId = 'pro' | 'pro_plus';

export interface PlanFeature {
  en: string;
  ar: string;
}

export interface MockPlan {
  id: SubscriptionPlanId;
  name: { en: string; ar: string };
  price: { en: string; ar: string };
  features: PlanFeature[];
  highlighted: boolean;
  badge?: { en: string; ar: string };
}

export const MOCK_PLANS: MockPlan[] = [
  {
    id: 'pro',
    name: { en: 'Pro', ar: 'برو' },
    price: { en: '$10 / month', ar: '١٠$ / شهرياً' },
    highlighted: false,
    features: [
      {
        en: 'Boosted visibility in recruiter search',
        ar: 'ظهور معزّز في بحث مسؤولي التوظيف',
      },
      {
        en: 'Priority placement in "Matched Iraqi Recruitment Posts"',
        ar: 'أولوية في "وظائف عراقية مميزة متطابقة مع مهاراتك"',
      },
      {
        en: '1 Featured CV Card refresh per week',
        ar: 'تحديث واحد لبطاقة السيرة المميزة أسبوعياً',
      },
      {
        en: 'Basic Match Index analytics',
        ar: 'تحليلات أساسية لمؤشر المطابقة',
      },
    ],
  },
  {
    id: 'pro_plus',
    name: { en: 'Pro+', ar: 'برو+' },
    price: { en: '$60 / month', ar: '٦٠$ / شهرياً' },
    highlighted: true,
    badge: { en: 'MOST POPULAR', ar: 'الأكثر رواجاً' },
    features: [
      {
        en: 'Top-of-list recruiter placement (guaranteed top 3 in match results)',
        ar: 'تصدر قوائم مسؤولي التوظيف (ضمان أعلى 3 في نتائج المطابقة)',
      },
      {
        en: 'Unlimited CV Card refreshes',
        ar: 'تحديثات غير محدودة لبطاقة السيرة الذاتية',
      },
      {
        en: 'Full Match Index analytics + skill-gap recommendations',
        ar: 'تحليلات كاملة لمؤشر المطابقة + توصيات سد فجوات المهارات',
      },
      {
        en: 'Direct messaging access to verified recruiters (e.g. Zain Iraq Telco Group, Basra Petroleum Corp)',
        ar: 'رسائل مباشرة لمسؤولي توظيف معتمدين (مثل مجموعة زين العراق، شركة نفط البصرة)',
      },
      {
        en: 'Verified "Pro+" badge shown on public CV Card',
        ar: 'شارة "برو+" معتمدة على بطاقة السيرة العامة',
      },
    ],
  },
];

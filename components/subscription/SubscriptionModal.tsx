import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { useSubscriptionStore, SubscriptionPlan } from '../../store/subscriptionStore';
import { MOCK_PLANS, MockPlan } from '../../data/mockPlans';
import { Modal } from '../shared/Modal';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanSelect: () => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  onPlanSelect,
}) => {
  const { lang, t } = useTranslationStore();
  const setSubscriptionPlan = useSubscriptionStore((s) => s.setSubscriptionPlan);

  const handleChoose = (planId: MockPlan['id']) => {
    setSubscriptionPlan(planId as SubscriptionPlan);
    onPlanSelect();
  };

  const proPlan = MOCK_PLANS.find((p) => p.id === 'pro')!;
  const proPlusPlan = MOCK_PLANS.find((p) => p.id === 'pro_plus')!;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      ariaLabelledBy="subscription-modal-title"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 end-4 z-10 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        aria-label={t('subscription.close')}
      >
        <X size={20} />
      </button>

      <div className="p-6 md:p-8">
        <h2
          id="subscription-modal-title"
          className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white mb-6 pe-8"
        >
          {t('subscription.choose_plan')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-stretch">
          <PlanCard
            plan={proPlan}
            lang={lang}
            ctaLabel={t('subscription.choose_pro')}
            variant="teal"
            onChoose={() => handleChoose('pro')}
          />
          <PlanCard
            plan={proPlusPlan}
            lang={lang}
            ctaLabel={t('subscription.choose_pro_plus')}
            variant="gold"
            onChoose={() => handleChoose('pro_plus')}
            includesProNote={t('subscription.includes_all_pro')}
          />
        </div>

        <p className="mt-6 text-center text-[11px] text-slate-400 font-medium">
          {t('subscription.footer_note')}
        </p>
      </div>
    </Modal>
  );
};

interface PlanCardProps {
  plan: MockPlan;
  lang: 'ar' | 'en';
  ctaLabel: string;
  variant: 'teal' | 'gold';
  onChoose: () => void;
  includesProNote?: string;
}

const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  lang,
  ctaLabel,
  variant,
  onChoose,
  includesProNote,
}) => {
  const isHighlighted = plan.highlighted;
  const borderClass =
    variant === 'gold'
      ? 'border-[#E8992E]'
      : 'border-[#22B8C4]';

  return (
    <div
      className={`relative flex flex-col p-5 rounded-2xl border-2 ${borderClass} bg-white dark:bg-slate-950 transition-all ${
        isHighlighted
          ? 'md:scale-[1.03] shadow-lg shadow-[#F5B942]/10'
          : 'shadow-sm'
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 start-4 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#F5B942] to-[#E8992E] text-[#0F172A] rounded-full shadow-sm">
          {plan.badge[lang]}
        </span>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
          {plan.name[lang]}
        </h3>
        <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">
          {plan.price[lang]}
        </p>
      </div>

      {includesProNote && (
        <p className="text-[10px] font-bold text-[#E8992E] uppercase tracking-wide mb-3">
          {includesProNote}
        </p>
      )}

      <ul className="space-y-2.5 flex-1 mb-5">
        {plan.features.map((feature) => (
          <li
            key={feature.en}
            className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            <CheckCircle2
              size={14}
              className={`shrink-0 mt-0.5 ${variant === 'gold' ? 'text-[#E8992E]' : 'text-[#22B8C4]'}`}
            />
            <span>{feature[lang]}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onChoose}
        className={`w-full py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${
          variant === 'gold'
            ? 'bg-gradient-to-r from-[#F5B942] to-[#E8992E] hover:from-[#F7C55A] hover:to-[#ECA840] text-[#0F172A] hover:shadow-[0_0_16px_rgba(245,185,66,0.2)]'
            : 'bg-[#22B8C4] hover:bg-[#1da3ae] text-white shadow-md'
        }`}
      >
        {ctaLabel}
      </button>
    </div>
  );
};

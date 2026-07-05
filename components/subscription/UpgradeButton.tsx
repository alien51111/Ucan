import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { useSubscriptionStore } from '../../store/subscriptionStore';
import { SubscriptionModal } from './SubscriptionModal';

interface UpgradeButtonProps {
  onPlanUpdated?: () => void;
}

const secondaryGoldClass =
  'inline-flex w-fit px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#F5B942] to-[#E8992E] text-[#0F172A] items-center justify-center gap-1.5 shadow-sm border border-[#E8992E]/30 font-sans whitespace-nowrap opacity-85 hover:opacity-100 transition-all';

const goldZapClass = 'text-[#C47A10] fill-[#E8992E] shrink-0';

export const UpgradeButton: React.FC<UpgradeButtonProps> = ({ onPlanUpdated }) => {
  const { t } = useTranslationStore();
  const subscriptionPlan = useSubscriptionStore((s) => s.subscriptionPlan);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlanSelect = () => {
    onPlanUpdated?.();
    setIsModalOpen(false);
  };

  const modal = (
    <SubscriptionModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      onPlanSelect={handlePlanSelect}
    />
  );

  if (subscriptionPlan !== 'free') {
    const activeLabel =
      subscriptionPlan === 'pro_plus'
        ? t('subscription.pro_plus_active')
        : t('subscription.pro_active');

    return (
      <>
        <div className="flex flex-col items-center gap-1 w-full">
          <div className={`${secondaryGoldClass} cursor-default`}>
            <Zap size={11} className={goldZapClass} />
            {activeLabel}
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="text-[10px] font-semibold text-slate-400 hover:text-cyan-500 underline underline-offset-2 transition-colors cursor-pointer"
          >
            {t('subscription.manage_plan')}
          </button>
        </div>
        {modal}
      </>
    );
  }

  return (
    <>
      <div className="flex justify-center w-full">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`${secondaryGoldClass} hover:from-[#F7C55A] hover:to-[#ECA840] hover:shadow-[0_0_16px_rgba(245,185,66,0.2)] active:scale-95 cursor-pointer`}
        >
          <Zap size={11} className={goldZapClass} />
          {t('subscription.upgrade_to_pro')}
        </button>
      </div>
      {modal}
    </>
  );
};

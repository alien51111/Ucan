import { create } from 'zustand';

export type SubscriptionPlan = 'free' | 'pro' | 'pro_plus';

interface SubscriptionState {
  subscriptionPlan: SubscriptionPlan;
  setSubscriptionPlan: (plan: SubscriptionPlan) => void;
}

export const useSubscriptionStore = create<SubscriptionState>()((set) => ({
  subscriptionPlan: 'free',
  setSubscriptionPlan: (plan) => set({ subscriptionPlan: plan }),
}));

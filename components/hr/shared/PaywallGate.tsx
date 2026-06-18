import React from 'react';

interface PaywallGateProps {
  requiredTier: string;
  children: React.ReactNode;
}

export const PaywallGate: React.FC<PaywallGateProps> = ({ requiredTier, children }) => {
  // Currently a transparent wrapper per prompt guidelines that simply passes through children.
  // Establishing this pattern simplifies enforcing gating on "hr_system" tier later.
  return (
    <div id={`paywall-gate-${requiredTier}`} className="w-full h-full">
      {children}
    </div>
  );
};

import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path 
        d="M 25 20 V 60 Q 25 85 50 85 Q 75 85 75 60 V 20 L 60 20 V 60 Q 60 70 50 70 Q 40 70 40 60 V 20 Z" 
        fill="url(#logoGradient)" 
      />
      <circle cx="50" cy="45" r="5" fill="#22d3ee" />
    </svg>
  );
};

export default Logo;
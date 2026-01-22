
import React from 'react';

interface WheelProps {
  isSpinning: boolean;
}

const Wheel: React.FC<WheelProps> = ({ isSpinning }) => {
  return (
    <div className={`relative w-80 h-80 md:w-[500px] md:h-[500px] ${isSpinning ? 'animate-spin' : ''}`} style={{ animationDuration: isSpinning ? '0.8s' : '0s', animationTimingFunction: 'linear' }}>
      {/* Mega Neon Ring */}
      <div className="absolute inset-[-25px] rounded-full border-[10px] border-white shadow-[0_0_120px_rgba(245,158,11,1),_inset_0_0_40px_rgba(245,158,11,0.8)] animate-pulse"></div>
      
      {/* SVG Wheel */}
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_50px_rgba(0,0,0,1)]">
        <defs>
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#fbbf24', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#f59e0b', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#78350f', stopOpacity: 1 }} />
          </linearGradient>
          <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: '#fff', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#f59e0b', stopOpacity: 1 }} />
          </radialGradient>
        </defs>
        
        {/* 24 Vibrant Sections */}
        {[...Array(24)].map((_, i) => (
          <path
            key={i}
            d={`M 50 50 L ${50 + 50 * Math.cos((i * 15 * Math.PI) / 180)} ${50 + 50 * Math.sin((i * 15 * Math.PI) / 180)} A 50 50 0 0 1 ${50 + 50 * Math.cos(((i + 1) * 15 * Math.PI) / 180)} ${50 + 50 * Math.sin(((i + 1) * 15 * Math.PI) / 180)} Z`}
            fill={i % 2 === 0 ? '#451a03' : '#b45309'}
            stroke="#fbbf24"
            strokeWidth="0.5"
          />
        ))}

        {/* Decorative Internal Rings */}
        <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="0.2" opacity="0.3" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#fbbf24" strokeWidth="0.1" opacity="0.5" />

        {/* Electric Dots */}
        {[...Array(24)].map((_, i) => (
          <circle
            key={`dot-${i}`}
            cx={50 + 46 * Math.cos(((i * 15 + 7.5) * Math.PI) / 180)}
            cy={50 + 46 * Math.sin(((i * 15 + 7.5) * Math.PI) / 180)}
            r="1.2"
            fill="#fff"
            className="animate-pulse"
          />
        ))}

        {/* Center Power Hub */}
        <circle cx="50" cy="50" r="14" fill="#000" stroke="#f59e0b" strokeWidth="1" />
        <circle cx="50" cy="50" r="10" fill="url(#hub-grad)" />
        <circle cx="50" cy="50" r="4" fill="#000" />
      </svg>
      
      {/* Pointer with Shadow */}
      <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-16 h-20 bg-gradient-to-b from-white via-amber-400 to-amber-600 z-50 shadow-[0_15px_30px_rgba(0,0,0,0.5)]" 
           style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}>
      </div>
    </div>
  );
};

export default Wheel;

import React from 'react';

interface LogoProps {
  variant?: 'primary' | 'compact' | 'footer';
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'primary', className = '', onClick }) => {
  if (variant === 'compact') {
    return (
      <div onClick={onClick} className={`flex items-center gap-2.5 cursor-pointer group ${className}`}>
        <div className="w-10 h-10 rounded-full bg-gyned-blue flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
          G
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-lg text-gyned-navy tracking-tight leading-none font-['Manrope']">GYNED</span>
          <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">Global</span>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div onClick={onClick} className={`flex items-center gap-3 cursor-pointer group ${className}`}>
        <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center text-gyned-blue font-extrabold text-xl shadow-lg">
          G
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-xl text-white tracking-tight leading-tight font-['Manrope']">GYNED GLOBAL</span>
          <span className="text-xs text-blue-200 font-medium tracking-wide">Global Youth Network for Empowerment & Development</span>
        </div>
      </div>
    );
  }

  return (
    <div onClick={onClick} className={`flex items-center gap-3 cursor-pointer group ${className}`}>
      <div className="w-11 h-11 rounded-lg bg-gyned-blue flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:bg-blue-700 transition-colors">
        G
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-xl text-gyned-navy tracking-tight leading-none font-['Manrope']">GYNED</span>
          <span className="bg-blue-100 text-gyned-blue text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">Global</span>
        </div>
        <span className="text-xs text-slate-600 font-medium tracking-tight mt-0.5">Empowering People • Transforming Communities</span>
      </div>
    </div>
  );
};

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  light?: boolean;
  horizontal?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true, light = false, horizontal = true }) => {
  const textColor = light ? 'text-white' : 'text-blueprint';
  const sloganColor = light ? 'text-gray-300' : 'text-gray-500';

  const iconPart = (
    <div className="relative w-12 h-12 flex-shrink-0">
      <svg
        viewBox="0 0 500 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        {/* House / Blueprint Part */}
        <path d="M250 50L100 180H400L250 50Z" fill="#1E40AF" /> {/* Deeper blue */}
        <path d="M150 180V300H250V180H150Z" fill="#1E40AF" />
        <path d="M250 180V300H350V180H250Z" fill="#1E40AF" />
        
        {/* Blueprint Lines */}
        <line x1="160" y1="200" x2="240" y2="200" stroke="white" strokeWidth="3" opacity="0.6" />
        <line x1="160" y1="230" x2="240" y2="230" stroke="white" strokeWidth="3" opacity="0.6" />
        <line x1="180" y1="180" x2="180" y2="300" stroke="white" strokeWidth="3" opacity="0.6" />
        <line x1="210" y1="180" x2="210" y2="300" stroke="white" strokeWidth="3" opacity="0.6" />
        
        <line x1="260" y1="210" x2="340" y2="210" stroke="white" strokeWidth="3" opacity="0.6" />
        <line x1="290" y1="180" x2="290" y2="300" stroke="white" strokeWidth="3" opacity="0.6" />
        <line x1="320" y1="180" x2="320" y2="300" stroke="white" strokeWidth="3" opacity="0.6" />

        {/* Chimney */}
        <rect x="330" y="110" width="25" height="45" fill="#1E3A8A" />

        {/* Brick Book Part */}
        <path d="M100 320C100 320 175 285 250 320C325 285 400 320 400 320V385C400 385 325 350 250 385C175 350 100 385 100 385V320Z" fill="#EA580C" />
        
        {/* Brick Lines */}
        <path d="M100 345C100 345 175 310 250 345M250 345C325 310 400 345 400 345" stroke="white" strokeWidth="2" opacity="0.4" />
        <path d="M100 365C100 365 175 330 250 365M250 365C325 330 400 365 400 365" stroke="white" strokeWidth="2" opacity="0.4" />
        
        <line x1="150" y1="320" x2="150" y2="345" stroke="white" strokeWidth="2" opacity="0.4" />
        <line x1="200" y1="320" x2="200" y2="345" stroke="white" strokeWidth="2" opacity="0.4" />
        <line x1="300" y1="320" x2="300" y2="345" stroke="white" strokeWidth="2" opacity="0.4" />
        <line x1="350" y1="320" x2="350" y2="345" stroke="white" strokeWidth="2" opacity="0.4" />
        
        {/* Center line of book */}
        <line x1="250" y1="320" x2="250" y2="385" stroke="white" strokeWidth="4" />
      </svg>
    </div>
  );

  const textPart = (
    <div className={`${horizontal ? 'ml-3' : 'mt-2'} pointer-events-none`}>
      <h1 className={`text-xl font-black leading-none flex items-center ${horizontal ? '' : 'justify-center'}`}>
        <span className="text-foundation">Bheti</span> 
        <span className={`mx-0.5 ${textColor}`}>&</span> 
        <span className={textColor}>Blueprint</span>
      </h1>
      <div className={`h-0.5 bg-gradient-to-r from-foundation to-blueprint mt-1 mb-0.5 w-full rounded-full opacity-60`}></div>
      <p className={`text-[8px] uppercase tracking-[0.25em] font-bold ${sloganColor}`}>Build Smarter. Build Better.</p>
    </div>
  );

  return (
    <div className={`flex ${horizontal ? 'flex-row items-center' : 'flex-col items-center'} ${className}`}>
      {iconPart}
      {showText && textPart}
    </div>
  );
};

export default Logo;

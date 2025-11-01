import React from 'react';

interface MascotProps {
  isThinking: boolean;
}

const Mascot: React.FC<MascotProps> = ({ isThinking }) => {
  const containerClasses = `
    w-12 h-12 sm:w-16 sm:h-16
    flex-shrink-0 
    transition-transform 
    duration-500 
    ${isThinking ? 'mascot-thinking' : 'mascot-idle'}
  `;

  return (
    <div className={containerClasses} title="Assistente Bíblico">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="robot-body-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#E5E7EB' }} />
            <stop offset="100%" style={{ stopColor: '#D1D5DB' }} />
          </linearGradient>
          <linearGradient id="robot-head-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#F9FAFB' }} />
            <stop offset="100%" style={{ stopColor: '#E5E7EB' }} />
          </linearGradient>
           <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
        </defs>
        
        <g className="avatar-main-group" transform="translate(0, 20)">
          {/* Head */}
          <rect x="28" y="20" width="44" height="30" rx="8" fill="url(#robot-head-gradient)" />
          
          {/* Ears */}
          <rect x="20" y="28" width="8" height="14" rx="4" fill="url(#robot-head-gradient)" />
          <rect x="72" y="28" width="8" height="14" rx="4" fill="url(#robot-head-gradient)" />
          
          {/* Antenna */}
          <rect x="48" y="12" width="4" height="8" fill="#B0B0B0" />
          <circle cx="50" cy="10" r="4" fill="#B0B0B0" />
           <circle cx="50" cy="10" r="2" fill="#34D399" className={`thinking-dot-2 ${isThinking ? '' : 'hidden'}`} filter="url(#glow)" />


          {/* Screen */}
          <rect x="33" y="25" width="34" height="20" rx="4" fill="#111827" />
          
          {/* Eyes & Mouth */}
          <g className="face-idle" style={{ opacity: isThinking ? 0 : 1, transition: 'opacity 0.3s' }}>
            <path d="M40 32 Q 42 34, 44 32" stroke="#34D399" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M56 32 Q 58 34, 60 32" stroke="#34D399" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M46 40 Q 50 43, 54 40" stroke="#34D399" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
          
          {/* Thinking dots */}
          <g className="face-thinking" style={{ opacity: isThinking ? 1 : 0, transition: 'opacity 0.3s' }}>
             <circle cx="42" cy="35" r="2" fill="#34D399" className="thinking-dot-1" filter="url(#glow)" />
             <circle cx="50" cy="35" r="2" fill="#34D399" className="thinking-dot-2" filter="url(#glow)" />
             <circle cx="58" cy="35" r="2" fill="#34D399" className="thinking-dot-3" filter="url(#glow)" />
          </g>
          
          {/* Branding */}
          <g>
            <rect x="34" y="53" width="32" height="14" rx="4" className="fill-gray-700" />
            <text 
              x="50" 
              y="60" 
              textAnchor="middle" 
              dominantBaseline="middle" 
              fontFamily="sans-serif" 
              fontSize="10" 
              fontWeight="bold" 
              className="fill-white"
              style={{ letterSpacing: '0.1em' }}
            >
              CBR
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default Mascot;
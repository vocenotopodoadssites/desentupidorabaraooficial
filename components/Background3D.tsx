
import React from 'react';

const Background3D: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Dynamic Gradient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      
      {/* Animated Pipes (SVG Paths) */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>
        
        {/* Pipe Network 1 */}
        <path 
          d="M-50,200 Q150,150 300,300 T600,200 T900,400 T1200,300" 
          stroke="url(#pipeGrad)" 
          strokeWidth="40" 
          fill="none" 
          strokeLinecap="round"
          className="animate-pulse"
        />
        
        {/* Pipe Network 2 */}
        <path 
          d="M1300,100 Q1000,300 800,100 T500,300 T200,100 T-100,200" 
          stroke="url(#pipeGrad)" 
          strokeWidth="30" 
          fill="none" 
          strokeLinecap="round"
          style={{ animationDelay: '1s' }}
          className="animate-pulse"
        />

        {/* Floating Particles (Water drops) */}
        {[...Array(15)].map((_, i) => (
          <circle 
            key={i} 
            cx={Math.random() * 100 + "%"} 
            cy={Math.random() * 100 + "%"} 
            r={Math.random() * 3 + 1} 
            fill="#60a5fa"
            className="animate-float"
            style={{ animationDelay: `${i * 0.5}s`, opacity: 0.3 }}
          />
        ))}
      </svg>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
    </div>
  );
};

export default Background3D;

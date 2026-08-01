import React from 'react';

const AtmosphericBackground = ({ children }) => {
  return (
    <div className="philosophy-atmospheric relative min-h-screen w-full overflow-hidden bg-[hsl(var(--philosophy-dark-navy))] text-[hsl(var(--philosophy-accent-pale-blue))]">
      {/* Base breathing gradient layer */}
      <div 
        className="absolute inset-0 philosophy-breathing mix-blend-overlay pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, hsl(var(--philosophy-midnight-blue)), transparent 70%)'
        }}
      />
      
      {/* Floating ambient layers */}
      <div 
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full philosophy-floating pointer-events-none z-0 mix-blend-screen opacity-30 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, hsl(var(--philosophy-midnight-blue)), transparent 60%)'
        }}
      />
      
      <div 
        className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full philosophy-floating pointer-events-none z-0 mix-blend-multiply opacity-40 blur-[150px]"
        style={{
          background: 'radial-gradient(circle, hsl(var(--philosophy-charcoal)), transparent 60%)',
          animationDelay: '-7s'
        }}
      />

      <div 
        className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] rounded-full philosophy-floating pointer-events-none z-0 mix-blend-overlay opacity-20 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, hsl(var(--philosophy-accent-gold)), transparent 70%)',
          animationDelay: '-12s'
        }}
      />

      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 bg-noise mix-blend-soft-light opacity-[0.04] pointer-events-none z-0" />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default AtmosphericBackground;
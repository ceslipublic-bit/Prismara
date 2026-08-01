import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const SplashArtButton = ({
  label,
  onClick,
  variant = 'primary', // primary, secondary, icon
  splashColor = 'gold', // gold, teal, purple, blue, pink, green
  size = 'md', // sm, md, lg
  icon: Icon,
  to,
  href,
  className,
  ariaLabel,
  ...props
}) => {
  const baseClasses = "relative inline-flex items-center justify-center font-medium tracking-widest uppercase transition-all duration-500 overflow-hidden group outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background z-10";
  
  const sizeClasses = {
    sm: "text-[10px] px-6 py-2.5 rounded-full",
    md: "text-xs px-8 py-3.5 rounded-full",
    lg: "text-sm px-10 py-4 rounded-full",
    icon: "p-3 rounded-full"
  };

  const selectedSize = variant === 'icon' ? sizeClasses.icon : sizeClasses[size];

  // Map the semantic color name to the CSS variable
  const colorVar = `var(--splash-${splashColor})`;

  const variantClasses = {
    primary: "bg-background text-foreground border border-white/10 hover:border-transparent hover:text-background",
    secondary: "bg-transparent text-foreground border border-white/20 hover:border-transparent",
    icon: "bg-background border border-white/10 text-muted-foreground hover:text-foreground"
  };

  const Component = to ? Link : href ? 'a' : 'button';
  const componentProps = to ? { to } : href ? { href, target: "_blank", rel: "noopener noreferrer" } : { onClick };

  return (
    <Component
      {...componentProps}
      className={cn(baseClasses, selectedSize, variantClasses[variant], className)}
      style={{ '--btn-splash': colorVar }}
      aria-label={ariaLabel || (typeof label === 'string' ? label : undefined)}
      {...props}
    >
      {/* Background Splash Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-0"
        style={{ 
          background: variant === 'primary' 
            ? `linear-gradient(135deg, hsl(var(--bg-darker)), hsl(${colorVar}))` 
            : `radial-gradient(circle at center, hsla(${colorVar}, 0.2) 0%, transparent 70%)`
        }}
      />
      
      {/* Intense Center Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 mix-blend-screen transition-all duration-700 blur-md z-0"
        style={{ 
          background: `radial-gradient(circle at center, hsla(${colorVar}, 0.6) 0%, transparent 60%)`,
          transform: 'scale(0.8)',
        }}
      />

      <div className={cn(
        "relative z-10 flex items-center justify-center gap-3",
        variant === 'primary' && "group-hover:text-black group-hover:font-semibold transition-colors duration-300"
      )}>
        {Icon && <Icon className={cn("w-4 h-4", variant === 'icon' ? "w-5 h-5" : "")} />}
        {variant !== 'icon' && label && <span>{label}</span>}
      </div>
      
      {/* Refraction edge highlight */}
      <div 
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"
        style={{ boxShadow: `inset 0 0 10px hsla(${colorVar}, 0.5)` }}
      />
    </Component>
  );
};

export default SplashArtButton;
import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const SplashArtIcon = ({
  icon: Icon,
  splashColor = 'teal',
  size = 'md',
  onClick,
  tooltip,
  to,
  href,
  className,
  ariaLabel
}) => {
  const colorVar = `var(--splash-${splashColor})`;
  
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12"
  };

  const iconSizeMap = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  };

  const Component = to ? Link : href ? 'a' : 'button';
  const componentProps = to ? { to } : href ? { href, target: "_blank", rel: "noopener noreferrer" } : { onClick };

  const buttonContent = (
    <Component
      {...componentProps}
      className={cn(
        "relative flex items-center justify-center rounded-full border border-white/5 bg-card/50 text-muted-foreground overflow-hidden group transition-all duration-500 hover:scale-110 hover:-translate-y-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        sizeMap[size],
        className
      )}
      aria-label={ariaLabel || tooltip}
    >
      {/* Background Splash Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-md pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at center, hsla(${colorVar}, 0.3) 0%, transparent 70%)`
        }}
      />
      
      {/* Inner Ring Refraction */}
      <div 
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 12px hsla(${colorVar}, 0.4)` }}
      />
      
      {/* Icon */}
      <Icon 
        className={cn(
          "relative z-10 transition-colors duration-300", 
          iconSizeMap[size]
        )} 
        style={{ '--icon-hover': `hsl(${colorVar})` }}
      />
      
      {/* Injecting a hover color via inline style trick for the icon */}
      <style>{`
        .group:hover > svg { color: var(--icon-hover); filter: drop-shadow(0 0 8px var(--icon-hover)); }
      `}</style>
    </Component>
  );

  if (tooltip) {
    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            {buttonContent}
          </TooltipTrigger>
          <TooltipContent 
            className="border-white/10 bg-card text-xs tracking-widest uppercase font-medium"
            style={{ borderTopColor: `hsl(${colorVar})` }}
          >
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return buttonContent;
};

export default SplashArtIcon;
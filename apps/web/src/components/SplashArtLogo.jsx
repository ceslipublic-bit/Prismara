import React from 'react';
import { motion } from 'framer-motion';

const SplashArtLogo = ({ className = "", size = 32 }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ rotate: -10, scale: 0.9 }}
      animate={{ rotate: 0, scale: 1 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <linearGradient id="prismatic-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--splash-gold))" />
          <stop offset="33%" stopColor="hsl(var(--splash-pink))" />
          <stop offset="66%" stopColor="hsl(var(--splash-purple))" />
          <stop offset="100%" stopColor="hsl(var(--splash-teal))" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--splash-gold))" stopOpacity="0.4" />
          <stop offset="100%" stopColor="hsl(var(--splash-gold))" stopOpacity="0" />
        </radialGradient>
        <filter id="blur-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Ambient Glow */}
      <circle cx="50" cy="50" r="40" fill="url(#glow)" />

      {/* Flowing Prismatic Shape */}
      <motion.path
        d="M25 75C25 75 35 25 50 25C65 25 75 45 75 45C75 45 65 85 50 85C35 85 25 75 25 75Z"
        fill="url(#prismatic-gradient)"
        filter="url(#blur-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      
      {/* Sharp Inner Refraction */}
      <path
        d="M35 65C35 65 42 35 50 35C58 35 65 50 65 50C65 50 58 75 50 75C42 75 35 65 35 65Z"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeOpacity="0.8"
        className="mix-blend-overlay"
      />
      
      {/* Core Light Point */}
      <circle cx="50" cy="45" r="3" fill="white" className="animate-pulse" style={{ animationDuration: '3s' }} />
    </motion.svg>
  );
};

export default SplashArtLogo;
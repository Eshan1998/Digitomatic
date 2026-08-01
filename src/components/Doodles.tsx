import React from 'react';

export const SquiggleDoodle: React.FC<{ className?: string }> = ({ className = "w-12 h-6 text-orange-500" }) => (
  <svg viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M5 15 C 20 2, 35 28, 50 15 C 65 2, 80 28, 95 15"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SpiralDoodle: React.FC<{ className?: string }> = ({ className = "w-10 h-10 text-indigo-500" }) => (
  <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M30 30 C30 25 25 20 20 20 C12 20 10 32 18 38 C28 45 42 38 42 22 C42 8 20 5 10 20"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const SparkleDoodle: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-yellow-400" }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M20 2 C20 12 28 20 38 20 C28 20 20 28 20 38 C20 28 12 20 2 20 C12 20 20 12 20 2 Z"
      fill="currentColor"
    />
  </svg>
);

export const LoopDoodle: React.FC<{ className?: string }> = ({ className = "w-16 h-8 text-teal-500" }) => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M10 25 C30 35, 45 5, 55 20 C65 35, 75 10, 110 25"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const UnderlineDoodle: React.FC<{ className?: string }> = ({ className = "w-full h-3 text-orange-500" }) => (
  <svg viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} preserveAspectRatio="none">
    <path
      d="M3 8 C 50 2, 120 11, 197 5"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

export const StarDoodle: React.FC<{ className?: string }> = ({ className = "w-8 h-8 text-red-500" }) => (
  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M25 5 L29 18 L43 18 L32 26 L36 40 L25 31 L14 40 L18 26 L7 18 L21 18 Z"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

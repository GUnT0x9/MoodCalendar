'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export type BackgroundTheme = 
  | 'default'
  | 'sunset'
  | 'ocean'
  | 'sakura'
  | 'aurora'
  | 'lavender'
  | 'coffee'
  | 'forest'
  | 'midnight'
  | 'peach'
  | 'mint'
  | 'galaxy';

interface ThemeConfig {
  name: string;
  gradient: string;
  accent: string;
  particleColor: string;
}

const THEMES: Record<BackgroundTheme, ThemeConfig> = {
  default: {
    name: 'Default',
    gradient: 'from-surface-50 via-surface-100 to-surface-50',
    accent: '#6366F1',
    particleColor: 'rgba(99, 102, 241, 0.1)',
  },
  sunset: {
    name: 'Sunset Glow',
    gradient: 'from-orange-100 via-pink-100 to-purple-100',
    accent: '#F97316',
    particleColor: 'rgba(249, 115, 22, 0.15)',
  },
  ocean: {
    name: 'Ocean Breeze',
    gradient: 'from-cyan-50 via-blue-100 to-indigo-100',
    accent: '#0EA5E9',
    particleColor: 'rgba(14, 165, 233, 0.15)',
  },
  sakura: {
    name: 'Cherry Blossom',
    gradient: 'from-pink-50 via-rose-100 to-pink-100',
    accent: '#EC4899',
    particleColor: 'rgba(236, 72, 153, 0.12)',
  },
  aurora: {
    name: 'Aurora Lights',
    gradient: 'from-teal-100 via-emerald-100 to-cyan-100',
    accent: '#14B8A6',
    particleColor: 'rgba(20, 184, 166, 0.15)',
  },
  lavender: {
    name: 'Lavender Field',
    gradient: 'from-violet-100 via-purple-100 to-fuchsia-100',
    accent: '#8B5CF6',
    particleColor: 'rgba(139, 92, 246, 0.12)',
  },
  coffee: {
    name: 'Cozy Coffee',
    gradient: 'from-amber-50 via-orange-50 to-stone-100',
    accent: '#D97706',
    particleColor: 'rgba(217, 119, 6, 0.1)',
  },
  forest: {
    name: 'Misty Forest',
    gradient: 'from-emerald-50 via-green-100 to-teal-100',
    accent: '#10B981',
    particleColor: 'rgba(16, 185, 129, 0.12)',
  },
  midnight: {
    name: 'Midnight Sky',
    gradient: 'from-slate-100 via-slate-200 to-zinc-100',
    accent: '#475569',
    particleColor: 'rgba(71, 85, 105, 0.1)',
  },
  peach: {
    name: 'Peach Cream',
    gradient: 'from-orange-50 via-amber-100 to-yellow-100',
    accent: '#FB923C',
    particleColor: 'rgba(251, 146, 60, 0.12)',
  },
  mint: {
    name: 'Fresh Mint',
    gradient: 'from-green-50 via-emerald-100 to-cyan-50',
    accent: '#34D399',
    particleColor: 'rgba(52, 211, 153, 0.12)',
  },
  galaxy: {
    name: 'Galaxy Dream',
    gradient: 'from-indigo-100 via-purple-100 to-pink-100',
    accent: '#6366F1',
    particleColor: 'rgba(99, 102, 241, 0.15)',
  },
};

interface BackgroundThemesProps {
  theme?: BackgroundTheme;
  showParticles?: boolean;
  showBlur?: boolean;
  children: React.ReactNode;
}

// Animated floating particles
function FloatingParticles({ color }: { color: string }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: color,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8 + p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

// Animated gradient blobs
function GradientBlobs({ accent }: { accent: string }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle, ${accent}40, transparent)` }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ x: -200, y: -100 }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
        style={{ background: `radial-gradient(circle, ${accent}30, transparent)` }}
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ right: -150, bottom: -100 }}
      />
    </div>
  );
}

export function BackgroundThemes({ 
  theme = 'default', 
  showParticles = true, 
  showBlur = true,
  children 
}: BackgroundThemesProps) {
  const currentTheme = THEMES[theme];

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${currentTheme.gradient} transition-all duration-700`}>
      {/* Base gradient layer */}
      <div className="fixed inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20 pointer-events-none z-0" />
      
      {/* Animated gradient blobs */}
      {showBlur && <GradientBlobs accent={currentTheme.accent} />}
      
      {/* Floating particles */}
      {showParticles && <FloatingParticles color={currentTheme.particleColor} />}
      
      {/* Content wrapper */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Theme selector component
export function ThemeSelector({ 
  currentTheme, 
  onThemeChange 
}: { 
  currentTheme: BackgroundTheme; 
  onThemeChange: (theme: BackgroundTheme) => void;
}) {
  return (
    <div className="p-4">
      <h3 className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-3">
        배경 테마
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {(Object.keys(THEMES) as BackgroundTheme[]).map((themeKey) => (
          <button
            key={themeKey}
            onClick={() => onThemeChange(themeKey)}
            className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-200 ${
              currentTheme === themeKey 
                ? 'ring-2 ring-brand-500 ring-offset-2 scale-105' 
                : 'hover:scale-105'
            }`}
            title={THEMES[themeKey].name}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${THEMES[themeKey].gradient}`} />
            {currentTheme === themeKey && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export { THEMES };
export default BackgroundThemes;

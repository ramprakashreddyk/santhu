'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, PartyPopper } from 'lucide-react';

export default function SurpriseBirthdayPage() {
  const [currentStage, setCurrentStage] = useState<'idle' | 'preparing' | 'exploding' | 'celebrating'>('idle');
  const [activeAnimation, setActiveAnimation] = useState<string>('');
  const [particles, setParticles] = useState<Array<{id: number; x: number; y: number; type: string; size: number; delay: number}>>([]);
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  const particlesRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize particles
  useEffect(() => {
    const initialParticles = [];
    const particleCount = Math.min(50, Math.floor(window.innerWidth / 15));
    
    for (let i = 0; i < particleCount; i++) {
      initialParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        type: ['💖', '✨', '🌟'][Math.floor(Math.random() * 3)],
        size: 12 + Math.random() * 20,
        delay: Math.random() * 5
      });
    }
    
    setParticles(initialParticles);
    
    return () => {
      if (animationRef.current) clearTimeout(animationRef.current);
      if (particlesRef.current) clearTimeout(particlesRef.current);
    };
  }, []);

  const startSurprise = () => {
    if (currentStage !== 'idle') return;
    
    // Stage 1: Preparing
    setCurrentStage('preparing');
    setActiveAnimation('preparing');
    
    // Play preparing sound
    const preparingSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-magic-sparkle-300.mp3');
    preparingSound.volume = 0.2;
    preparingSound.play().catch(() => {});
    
    // Smooth transition to exploding
    animationRef.current = setTimeout(() => {
      setCurrentStage('exploding');
      setActiveAnimation('exploding');
      
      // Big explosion sound
      const explosionSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-balloon-pop-2928.mp3');
      explosionSound.volume = 0.3;
      explosionSound.play().catch(() => {});
      
      // Multiple explosion waves
      const explosionWaves = [300, 600, 900, 1200];
      explosionWaves.forEach((delay, index) => {
        setTimeout(() => {
          setActiveAnimation(`explosion-wave-${index}`);
        }, delay);
      });
      
      // Transition to celebrating
      animationRef.current = setTimeout(() => {
        setCurrentStage('celebrating');
        setActiveAnimation('celebrating');
        
        // Birthday music
        const birthdaySound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-birthday-horn-576.mp3');
        birthdaySound.volume = 0.3;
        birthdaySound.play().catch(() => {});
        
        // Periodic celebration effects
        particlesRef.current = setInterval(() => {
          setActiveAnimation('celebration-pulse');
          setTimeout(() => setActiveAnimation(''), 4000);
        }, 3000);
        
      }, 2000);
      
    }, 4000);
  };

  const resetSurprise = () => {
    if (particlesRef.current) clearInterval(particlesRef.current);
    if (animationRef.current) clearTimeout(animationRef.current);
    
    setCurrentStage('idle');
    setActiveAnimation('');
  };

  // Render based on current stage
  const renderStage = () => {
    switch (currentStage) {
      case 'idle':
        return renderIdleStage();
      case 'preparing':
        return renderPreparingStage();
      case 'exploding':
        return renderExplodingStage();
      case 'celebrating':
        return renderCelebratingStage();
      default:
        return renderIdleStage();
    }
  };

  const renderIdleStage = () => (
    <div className="text-center max-w-2xl mx-auto">
      <div className="mb-8 sm:mb-12 animate-fadeIn">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
          Special Surprise for Junnu! 🎁
        </h1>
        <p className="text-lg sm:text-xl text-gray-300">
          Ready for a magical birthday experience?
        </p>
      </div>
      
      <button
        onClick={startSurprise}
        className="relative group mx-auto transform transition-all duration-500 hover:scale-105"
      >
        {/* Button glow */}
        <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-slow"></div>
        
        {/* Main button */}
        <div className="relative bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-6 sm:px-12 sm:py-10 md:px-20 md:py-12 rounded-full text-lg sm:text-2xl md:text-3xl font-bold transition-all duration-500 group-hover:shadow-2xl">
          <div className="flex items-center gap-2 sm:gap-4 justify-center">
            <Sparkles className="animate-spin-slow flex-shrink-0" size={24} />
            <span className="whitespace-nowrap">
              START THE MAGIC! ✨
            </span>
            <Heart className="animate-pulse flex-shrink-0" size={24} />
          </div>
        </div>
        
        {/* Orbiting elements */}
        <div className="absolute inset-0 hidden sm:block">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl opacity-70"
              style={{
                animation: `orbit 4s linear infinite ${i * 0.5}s`,
                left: '50%',
                top: '50%',
              }}
            >
              ⭐
            </div>
          ))}
        </div>
      </button>
      
      <p className="mt-6 sm:mt-8 text-gray-400 text-base sm:text-lg">
        Click to begin the birthday celebration! 🚀
      </p>
      
      {/* Preview elements */}
      <div className="flex justify-center gap-2 mt-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="text-lg sm:text-xl opacity-50 animate-float-slow"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            💝
          </div>
        ))}
      </div>
    </div>
  );

  const renderPreparingStage = () => (
    <div className="relative min-h-[60vh] flex flex-col items-center justify-center px-4 animate-slideIn">
      {/* Main content */}
      <div className="relative z-20 text-center max-w-2xl mx-auto">
        {/* Animated crystal ball */}
        <div className="relative mb-8">
          {/* Outer glow rings */}
          {[...Array(3)].map((_, i) => (
            <div
              key={`ring-${i}`}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-400/30 animate-orbitalRing"
              style={{
                width: `${120 + i * 40}px`,
                height: `${120 + i * 40}px`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '3s'
              }}
            />
          ))}
          
          {/* Crystal ball container */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto">
            {/* Crystal ball glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulseGlow blur-xl"></div>
            
            {/* Crystal ball */}
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-cyan-400/40 via-purple-500/40 to-transparent backdrop-blur-sm border-2 border-white/30 shadow-2xl animate-crystalFloat">
              {/* Inner glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-innerSpin"></div>
              
              {/* Magic sparkles inside */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`sparkle-${i}`}
                    className="absolute text-lg animate-sparkleFloat"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      animationDuration: `${2 + Math.random() * 3}s`
                    }}
                  >
                    ✨
                  </div>
                ))}
              </div>
              
              {/* Central crystal */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-5xl sm:text-6xl md:text-7xl animate-crystalPulse">
                  💎
                </div>
              </div>
            </div>
            
            {/* Floating particles around crystal */}
            {[...Array(6)].map((_, i) => {
              const angle = (i / 6) * Math.PI * 2;
              const radius = 100;
              const x = 50 + Math.cos(angle) * radius;
              const y = 50 + Math.sin(angle) * radius;
              
              return (
                <div
                  key={`particle-${i}`}
                  className="absolute text-xl sm:text-2xl animate-orbitalParticle"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animationDelay: `${i * 0.5}s`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {['✨', '⭐', '🌟', '💫', '🔮', '⚡'][i]}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Text content */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-textShimmer">
              Crafting Magic...
            </span>
          </h2>
          
          <p className="text-xl sm:text-2xl text-gray-300 animate-fadeInDelayed">
            Something extraordinary is taking shape! ✨
          </p>
          
          {/* Progress bar */}
          <div className="relative w-full max-w-md mx-auto h-2 bg-gray-800/50 rounded-full overflow-hidden">
            <div className="absolute inset-0">
              <div className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full animate-progressFill"></div>
            </div>
            {/* Progress glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-progressGlow rounded-full"></div>
          </div>
          
          {/* Loading dots with text */}
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center gap-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 animate-dotPulse"
                  style={{
                    animationDelay: `${i * 0.15}s`,
                    boxShadow: '0 0 12px currentColor'
                  }}
                />
              ))}
            </div>
            <p className="text-lg text-cyan-300 animate-pulse">
              Charging the birthday magic... {Math.floor(Math.random() * 30 + 70)}%
            </p>
          </div>
        </div>
      </div>
      
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating energy particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`energy-${i}`}
            className="absolute rounded-full animate-energyFloat"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 8}px`,
              height: `${2 + Math.random() * 8}px`,
              background: `radial-gradient(circle, 
                rgba(0, 255, 255, ${0.3 + Math.random() * 0.3}) 0%,
                rgba(147, 51, 234, ${0.2 + Math.random() * 0.2}) 50%,
                transparent 100%)`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Magic runes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`rune-${i}`}
            className="absolute text-2xl opacity-10 animate-runeFloat"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${8 + Math.random() * 8}s`
            }}
          >
            {['🔯', '✡️', '☯️', '🕉️', '☸️', '🪬', '🧿', '✨'][i]}
          </div>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes orbitalRing {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) scale(1);
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) scale(1.1);
            opacity: 0.5;
          }
        }
        
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.3;
            filter: blur(40px);
          }
          50% {
            opacity: 0.6;
            filter: blur(30px);
          }
        }
        
        @keyframes crystalFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(5deg);
          }
          66% {
            transform: translateY(5px) rotate(-5deg);
          }
        }
        
        @keyframes innerSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes sparkleFloat {
          0%, 100% {
            transform: translateY(0) scale(0.8);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-15px) scale(1.2);
            opacity: 1;
          }
        }
        
        @keyframes crystalPulse {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 8px rgba(0, 255, 255, 0.5));
          }
          50% {
            transform: scale(1.1);
            filter: drop-shadow(0 0 15px rgba(147, 51, 234, 0.8));
          }
        }
        
        @keyframes orbitalParticle {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) translateX(60px) rotate(0deg);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) translateX(60px) rotate(-360deg);
            opacity: 0.8;
          }
        }
        
        @keyframes textShimmer {
          0%, 100% {
            background-position: 0% 50%;
            filter: drop-shadow(0 0 10px rgba(0, 255, 255, 0.3));
          }
          50% {
            background-position: 100% 50%;
            filter: drop-shadow(0 0 15px rgba(147, 51, 234, 0.5));
          }
        }
        
        @keyframes fadeInDelayed {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          50% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes progressFill {
          0% {
            width: 0%;
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            width: 85%;
            background-position: 0% 50%;
          }
        }
        
        @keyframes progressGlow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }
        
        @keyframes dotPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.3);
            opacity: 1;
          }
        }
        
        @keyframes energyFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10%, 90% {
            opacity: 0.6;
          }
          50% {
            transform: translateY(-40px) rotate(180deg);
            opacity: 1;
          }
        }
        
        @keyframes runeFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(180deg);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-orbitalRing {
          animation: orbitalRing linear infinite;
        }
        
        .animate-pulseGlow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        
        .animate-crystalFloat {
          animation: crystalFloat 6s ease-in-out infinite;
        }
        
        .animate-innerSpin {
          animation: innerSpin 20s linear infinite;
        }
        
        .animate-sparkleFloat {
          animation: sparkleFloat ease-in-out infinite;
        }
        
        .animate-crystalPulse {
          animation: crystalPulse 2s ease-in-out infinite;
        }
        
        .animate-orbitalParticle {
          animation: orbitalParticle 6s linear infinite;
        }
        
        .animate-textShimmer {
          background-size: 200% auto;
          animation: textShimmer 3s ease-in-out infinite;
        }
        
        .animate-fadeInDelayed {
          animation: fadeInDelayed 1.5s ease-out forwards;
        }
        
        .animate-progressFill {
          animation: progressFill 4s ease-in-out forwards;
        }
        
        .animate-progressGlow {
          animation: progressGlow 2s ease-in-out infinite;
        }
        
        .animate-dotPulse {
          animation: dotPulse 1.5s ease-in-out infinite;
        }
        
        .animate-energyFloat {
          animation: energyFloat ease-in-out infinite;
        }
        
        .animate-runeFloat {
          animation: runeFloat ease-in-out infinite;
        }
      `}</style>
    </div>
  );

  const renderExplodingStage = () => (
    <div className="relative min-h-[60vh] flex flex-col items-center justify-center px-4">
      {/* Central explosion core */}
      <div className="relative z-20 text-center animate-scaleIn">
        {/* Explosion layers */}
        <div className="relative mb-8">
          {/* Core explosion */}
          <div className="relative">
            {/* Innermost glow */}
            <div className="absolute inset-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-r from-yellow-400/70 via-orange-500/70 to-red-500/70 animate-pulseFast blur-xl"></div>
            </div>
            
            {/* Explosion emoji with bounce */}
            <div className="text-7xl sm:text-8xl md:text-9xl relative z-10">
              <div className="animate-quickBounce">💥</div>
            </div>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 opacity-50 animate-shimmer">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent blur-md"></div>
            </div>
          </div>
          
          {/* Expanding shockwaves */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div 
                className="absolute rounded-full border-2 border-yellow-400/40 animate-shockwaveExpand"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: '1.5s'
                }}
              ></div>
            </div>
          ))}
        </div>
        
        {/* Boom text with impact effect */}
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-gradientText">
              BOOOOOM!
            </span>
            <span className="ml-4 text-3xl sm:text-4xl md:text-5xl animate-bounce" style={{animationDelay: '0.2s'}}>
              🎊
            </span>
          </h2>
          
          <div className="relative inline-block">
            <p className="text-xl sm:text-2xl text-pink-300 animate-pulseFast relative z-10">
              Get ready for the celebration!
            </p>
            <div className="absolute -inset-1 bg-pink-500/10 blur-lg rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Particle explosion effects */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Burst particles */}
        {[...Array(50)].map((_, i) => {
          const angle = (i / 50) * Math.PI * 2;
          const distance = 200 + Math.random() * 100;
          const duration = 1 + Math.random() * 0.5;
          
          return (
            <div
              key={`burst-${i}`}
              className="absolute text-lg sm:text-xl will-change-transform"
              style={{
                left: '50%',
                top: '50%',
                animation: `particleBurst ${duration}s cubic-bezier(0.5, 0, 0.5, 1) forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
                transform: 'translate(-50%, -50%)',
                '--end-x': `${Math.cos(angle) * distance}px`,
                '--end-y': `${Math.sin(angle) * distance}px`
              } as React.CSSProperties}
            >
              {['✨', '⭐', '⚡', '🎇', '💫'][Math.floor(Math.random() * 5)]}
            </div>
          );
        })}
        
        {/* Floating debris */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`debris-${i}`}
            className="absolute text-lg opacity-70 will-change-transform"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatDebris 4s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              fontSize: `${12 + Math.random() * 20}px`
            }}
          >
            {['🎉', '🎊', '🎈', '🎁'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
        
        {/* Glimmer effects */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`glimmer-${i}`}
            className="absolute w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-white will-change-transform"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animation: `glimmer ${1 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              boxShadow: '0 0 8px 2px rgba(255, 255, 255, 0.8)'
            }}
          />
        ))}
      </div>
      
      {/* Screen shake effect container */}
      <div className="absolute inset-0 animate-shakeScreen pointer-events-none"></div>
      
      <style jsx>{`
        @keyframes scaleIn {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          70% {
            opacity: 1;
            transform: scale(1.1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes quickBounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0) scale(1);
          }
          40% {
            transform: translateY(-40px) scale(1.3);
          }
          60% {
            transform: translateY(-20px) scale(1.2);
          }
        }
        
        @keyframes pulseFast {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        
        @keyframes shockwaveExpand {
          0% {
            width: 20px;
            height: 20px;
            opacity: 0.8;
            border-width: 3px;
          }
          100% {
            width: 500px;
            height: 500px;
            opacity: 0;
            border-width: 1px;
          }
        }
        
        @keyframes gradientText {
          0%, 100% {
            background-position: 0% 50%;
            filter: drop-shadow(0 0 10px rgba(255, 193, 7, 0.5));
          }
          50% {
            background-position: 100% 50%;
            filter: drop-shadow(0 0 20px rgba(255, 87, 34, 0.8));
          }
        }
        
        @keyframes particleBurst {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translate(
              calc(-50% + var(--end-x)),
              calc(-50% + var(--end-y))
            ) scale(1.5);
            opacity: 0;
          }
        }
        
        @keyframes floatDebris {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        
        @keyframes glimmer {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes shimmer {
          0%, 100% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes shakeScreen {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-10px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(10px);
          }
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-quickBounce {
          animation: quickBounce 1s ease;
        }
        
        .animate-pulseFast {
          animation: pulseFast 0.5s ease-in-out infinite;
        }
        
        .animate-shockwaveExpand {
          animation: shockwaveExpand 1.5s ease-out forwards;
        }
        
        .animate-gradientText {
          background-size: 200% auto;
          animation: gradientText 2s linear infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
        
        .animate-shakeScreen {
          animation: shakeScreen 0.5s ease-in-out;
        }
        
        /* Performance optimization */
        .will-change-transform {
          will-change: transform;
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
    </div>
  );

  const renderCelebratingStage = () => (
    <div className="text-center max-w-2xl mx-auto animate-slideUp">
      <div className="mb-6 sm:mb-8">
        <div className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6 animate-float">
          🎂
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-400 bg-clip-text text-transparent">
          HAPPY BIRTHDAY!
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6 animate-pulse">
          Junnu! 💖
        </h2>
      </div>
      
      <div className="p-6 sm:p-8 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl mb-6 sm:mb-8">
        <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4">
          Wishing you the most amazing birthday ever! 🎉
        </p>
        <p className="text-lg sm:text-xl text-pink-300 italic mb-6">
          May all your dreams come true and your heart be filled with joy!
        </p>
        
        {/* Celebration emojis */}
        <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
          {['✨', '🎁', '💝', '🥳', '🎈'].map((emoji, i) => (
            <div
              key={i}
              className="text-2xl sm:text-3xl animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {emoji}
            </div>
          ))}
        </div>
      </div>
      
      <button
        onClick={resetSurprise}
        className="px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-bold hover:scale-105 active:scale-95 transition-transform duration-300 shadow-xl text-sm sm:text-base"
      >
        Experience Again! 🔄
      </button>
      
      <div className="mt-6 flex items-center justify-center gap-2 text-white/80 text-sm sm:text-base">
        <PartyPopper className="text-yellow-400 animate-bounce" size={20} />
        <span>Celebrating Junnu's Special Day! 🎊</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 overflow-hidden relative">
      {/* Background particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute opacity-30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              fontSize: `${particle.size}px`,
              animation: `floatParticle 20s linear infinite ${particle.delay}s`,
            }}
          >
            {particle.type}
          </div>
        ))}
      </div>

      {/* Celebration confetti */}
      {currentStage === 'celebrating' && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(30)].map((_, i) => {
            const x = Math.random() * 100;
            const duration = 3 + Math.random() * 2;
            const delay = Math.random() * 5;
            
            return (
              <div
                key={`confetti-${i}`}
                className="absolute text-xl opacity-70"
                style={{
                  left: `${x}%`,
                  top: '-20px',
                  animation: `confetti ${duration}s linear infinite ${delay}s`,
                  animationPlayState: currentStage === 'celebrating' ? 'running' : 'paused',
                }}
              >
                {['🎉', '✨', '🎊'][Math.floor(Math.random() * 3)]}
              </div>
            );
          })}
        </div>
      )}

      {/* Main content */}
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-20">
        {/* Progress indicator */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-2">
            {['idle', 'preparing', 'exploding', 'celebrating'].map((stage, index) => {
              const stageIndex = ['idle', 'preparing', 'exploding', 'celebrating'].indexOf(currentStage);
              const isActive = stage === currentStage;
              const isCompleted = index < stageIndex;
              
              return (
                <div
                  key={stage}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-500 ${
                    isActive
                      ? 'bg-white scale-125'
                      : isCompleted
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500'
                      : 'bg-white/20'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Dynamic content */}
        <div className="w-full max-w-4xl mx-auto transition-all duration-1000">
          {renderStage()}
        </div>

        {/* Audio control */}
        <div className="absolute bottom-6">
          <button
            onClick={() => {
              // Toggle audio here if needed
            }}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            🎵 Sound On
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) translateX(10px) rotate(90deg);
          }
          50% {
            transform: translateY(-40px) translateX(-10px) rotate(180deg);
          }
          75% {
            transform: translateY(-20px) translateX(10px) rotate(270deg);
          }
        }
        
        @keyframes confetti {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        @keyframes sparkle {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes orbit {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) translateX(80px) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) translateX(80px) rotate(-360deg);
          }
        }
        
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        
        @keyframes glow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-10px);
            opacity: 0.8;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-spin-slow {
          animation: spinSlow 4s linear infinite;
        }
        
        .animate-pulse-slow {
          animation: pulseSlow 2s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: floatSlow 4s ease-in-out infinite;
        }
        
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        /* Prevent flickering */
        .will-change-transform {
          will-change: transform;
          backface-visibility: hidden;
        }
        
        /* Smooth transitions */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        /* Mobile optimizations */
        @media (max-width: 640px) {
          @keyframes orbit {
            0% {
              transform: translate(-50%, -50%) rotate(0deg) translateX(60px) rotate(0deg);
            }
            100% {
              transform: translate(-50%, -50%) rotate(360deg) translateX(60px) rotate(-360deg);
            }
          }
        }
      `}</style>
    </div>
  );
}
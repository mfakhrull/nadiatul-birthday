'use client';

import { useState } from 'react';
import Image from 'next/image';
import BirthdayInvitation from './components/BirthdayInvitation';
import HeartCatchingGame from './components/HeartCatchingGame';
import SpecialVideoMessage from './components/SpecialVideoMessage';

export default function Home() {
  const [currentView, setCurrentView] = useState<'invitation' | 'game' | 'success' | 'video'>('invitation');

  return (
    <div className="min-h-screen p-4">
      {currentView === 'invitation' && (
        <BirthdayInvitation onStartGame={() => setCurrentView('game')} />
      )}
      {currentView === 'game' && (
        <HeartCatchingGame 
          onWin={() => setCurrentView('success')} 
          onBack={() => setCurrentView('invitation')}
        />
      )}
      {currentView === 'success' && (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
          {/* Retro celebration effects */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <div
                key={`celebration-${i}`}
                className="absolute animate-heart-fall retro-icon"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`,
                }}
              >
                {i % 4 === 0 ? (
                  <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={32} height={32} style={{ imageRendering: 'pixelated' }} />
                ) : i % 4 === 1 ? (
                  <Image src="/star-pixel-art.svg" alt="Star" width={24} height={24} style={{ imageRendering: 'pixelated' }} />
                ) : i % 4 === 2 ? (
                  <Image src="/golden-trophy-pixel-art.svg" alt="Trophy" width={28} height={28} style={{ imageRendering: 'pixelated' }} />
                ) : (
                  <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={40} height={20} style={{ imageRendering: 'pixelated' }} />
                )}
              </div>
            ))}
          </div>

          <div className="retro-window max-w-3xl w-full animate-retro-glow">
            <div className="window-content text-center">
              {/* Victory celebration */}
              <div className="mb-8">
                <div className="mb-4 animate-pixel-bounce flex justify-center">
                  <Image 
                    src="/winner-cup-with-confeti-pixel-art.svg"
                    alt="Victory celebration"
                    width={120}
                    height={120}
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
                <div className="flex justify-center space-x-6 mb-6">
                  <div className="retro-icon animate-celebration">
                    <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={48} height={48} style={{ imageRendering: 'pixelated' }} />
                  </div>
                  <div className="retro-icon animate-celebration" style={{ animationDelay: '0.3s' }}>
                    <Image src="/star-pixel-art.svg" alt="Star" width={44} height={44} style={{ imageRendering: 'pixelated' }} />
                  </div>
                  <div className="retro-icon animate-celebration" style={{ animationDelay: '0.6s' }}>
                    <Image src="/golden-trophy-pixel-art.svg" alt="Trophy" width={46} height={46} style={{ imageRendering: 'pixelated' }} />
                  </div>
                </div>
              </div>

              <h1 className="retro-title mb-8">
                MISSION COMPLETE!
              </h1>
              
              <div className="retro-text text-lg mb-10 leading-relaxed">
                You caught all the hearts!<br />
                <span className="retro-small flex items-center justify-center gap-2 mt-2">
                  Just like how you caught mine...
                  <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={48} height={24} style={{ imageRendering: 'pixelated' }} />
                </span>
              </div>

              {/* The big question in retro popup style */}
              <div className="retro-popup p-8 mb-10 mx-auto max-w-lg">
                <div className="mb-4 animate-pixel-bounce flex justify-center">
                  <Image 
                    src="/white-speech-buble-pixel-art.svg"
                    alt="Speech bubble"
                    width={96}
                    height={72}
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
                <p className="retro-title text-lg mb-6" style={{ fontSize: '16px', lineHeight: '1.4' }}>
                  BIRTHDAY DATE REQUEST
                </p>
                <p className="retro-text text-sm leading-relaxed mb-4">
                  Will you go on a magical birthday adventure with me?
                </p>
                <p className="retro-small flex items-center justify-center gap-2">
                  Let&apos;s make this birthday legendary!
                  <Image src="/star-pixel-art.svg" alt="Star" width={24} height={24} style={{ imageRendering: 'pixelated' }} />
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button 
                  onClick={() => setCurrentView('invitation')}
                  className="retro-button-secondary retro-button"
                >
                  PLAY AGAIN
                </button>
                <div className="retro-small">or</div>
                <button 
                  className="retro-button flex items-center gap-2"
                  onClick={() => setCurrentView('video')}
                >
                  <Image src="/check-sign-pixel-art.svg" alt="Check" width={24} height={24} style={{ imageRendering: 'pixelated' }} />
                  YES, LET&apos;S GO!
                </button>
              </div>

              {/* Sweet footer message */}
              <div className="mt-6 pt-4 border-t-2 border-dashed" style={{ borderColor: 'var(--text-light)' }}>
                <p className="retro-small opacity-70 flex items-center justify-center gap-2">
                  You make every day feel like a celebration
                  <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                </p>
              </div>
            </div>
          </div>

          {/* Corner retro icons */}
          <div className="absolute top-6 left-6 retro-icon animate-pixel-bounce">
            <Image 
              src="/two-attach-balloon-pixel-art.svg"
              alt="Balloons"
              width={64}
              height={80}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
          <div className="absolute top-6 right-6 retro-icon animate-pixel-bounce" style={{ animationDelay: '0.5s' }}>
            <Image 
              src="/cat-2-pixel-art.svg"
              alt="Cat celebration"
              width={56}
              height={56}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>
      )}
      {currentView === 'video' && (
        <SpecialVideoMessage 
          onBack={() => setCurrentView('success')}
        />
      )}
    </div>
  );
}

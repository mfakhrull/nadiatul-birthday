'use client';

import Image from 'next/image';

interface BirthdayInvitationProps {
  onStartGame: () => void;
}

export default function BirthdayInvitation({ onStartGame }: BirthdayInvitationProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Retro floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute retro-icon animate-heart-fall"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          >
            <Image 
              src="/arcade-heart-red-pixel-art.svg"
              alt="Floating heart"
              width={40}
              height={40}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        ))}
        
        {/* Floating clouds */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`cloud-${i}`}
            className="absolute retro-icon animate-heart-fall opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
            }}
          >
            <Image 
              src="/pastel-cloud-pixel-art.svg"
              alt="Floating cloud"
              width={60}
              height={45}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        ))}
      </div>

      <div className="retro-window max-w-2xl w-full animate-retro-glow">
        <div className="window-content text-center">
          {/* Character section */}
          <div className="mb-8">
            <div className="pixel-character mx-auto mb-4">
              <Image 
                src="/her_pixel_character_nobg.png" 
                alt="Beautiful birthday girl" 
                width={208}
                height={168}
                className="mx-auto animate-pixel-bounce"
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
            <div className="retro-small">
              The birthday princess herself! ✨
            </div>
          </div>

          {/* Main birthday message */}
          <h1 className="retro-title mb-6">
            HAPPY BIRTHDAY!
          </h1>
          
          <div className="retro-text text-lg mb-8 leading-relaxed">
            Today&apos;s your special day! 🎂<br />
            <span className="retro-small">I&apos;ve prepared something fun for you...</span>
          </div>

          {/* Game invitation in retro style */}
          <div className="retro-popup p-6 mb-8 mx-auto max-w-md">
            <div className="mb-3 animate-pixel-bounce flex justify-center">
              <Image 
                src="/retro-game-controller-pixel-art.svg"
                alt="Game controller"
                width={80}
                height={80}
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
            <p className="retro-text text-sm mb-3">
              Ready for a cute mini-game?
            </p>
            <p className="retro-small">
              Catch 20 floating hearts to unlock a special surprise!
            </p>
            <div className="flex justify-center mt-3">
              <Image 
                src="/pixel-cute-little-3-hearts.svg"
                alt="Three hearts"
                width={64}
                height={32}
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
          </div>

          <button 
            onClick={onStartGame}
            className="retro-button mb-6 animate-pixel-bounce"
            style={{ animationDelay: '1s' }}
          >
            START GAME! 🎀
          </button>

          <div className="retro-small mt-4 opacity-70 flex items-center justify-center gap-2">
            Use arrow keys or WASD to move • Collect hearts for magic!
            <Image 
              src="/star-pixel-art.svg"
              alt="Star"
              width={24}
              height={24}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>
      </div>

      {/* Retro corner decorations */}
      <div className="absolute top-6 left-6 retro-icon animate-pixel-bounce">
        <Image 
          src="/pastel-cloud-pixel-art.svg"
          alt="Cloud decoration"
          width={108}
          height={108}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div className="absolute top-6 right-6 retro-icon animate-pixel-bounce" style={{ animationDelay: '0.5s' }}>
        <Image 
          src="/star-pixel-art.svg"
          alt="Star decoration"
          width={64}
          height={64}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div className="absolute bottom-6 left-6 retro-icon animate-pixel-bounce" style={{ animationDelay: '1s' }}>
        <Image 
          src="/pink-balloon-pixel-art.svg"
          alt="Pink balloon"
          width={72}
          height={72}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div className="absolute bottom-6 right-6 retro-icon animate-pixel-bounce" style={{ animationDelay: '1.5s' }}>
        <Image 
          src="/cat-pixel-art.svg"
          alt="Cute cat"
          width={108}
          height={108}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    </div>
  );
}
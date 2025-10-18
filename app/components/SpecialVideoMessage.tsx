'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

interface SpecialVideoMessageProps {
  onBack: () => void;
}

export default function SpecialVideoMessage({ onBack }: SpecialVideoMessageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showWishes, setShowWishes] = useState(false);
  const [showSecretPopup, setShowSecretPopup] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Carousel content: 2 images + 2 videos
  const totalSlides = 4;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
      // Auto-show wishes when reaching the last slide
      if (currentSlide + 1 === totalSlides - 1) {
        setTimeout(() => setShowWishes(true), 500);
      }
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    // Auto-show wishes when going directly to the last slide
    if (index === totalSlides - 1) {
      setTimeout(() => setShowWishes(true), 500);
    }
  };

  return (
    <div className="min-h-screen p-4 relative overflow-hidden">
      {/* Romantic floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={`float-${i}`}
            className="absolute animate-heart-fall retro-icon"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: '8s',
            }}
          >
            {i % 2 === 0 ? (
              <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
            ) : (
              <Image src="/star-pixel-art.svg" alt="Star" width={16} height={16} style={{ imageRendering: 'pixelated' }} />
            )}
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 relative z-10">
        <button 
          onClick={onBack}
          className="retro-button-secondary retro-button-small"
        >
          ← BACK
        </button>
        
        <div className="retro-title text-center flex items-center gap-2">
          <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} />
          OUR STORY
          <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} />
        </div>
        
        <div className="w-20"></div> {/* Spacer for centering */}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Video Player Container */}
        <div className="retro-window mb-8 animate-retro-glow">
          <div className="window-content p-6">
            {/* Video Title */}
            <div className="text-center mb-6">
              <h2 className="retro-title text-xl mb-2">A Special Message</h2>
              <div className="flex justify-center items-center gap-2">
                <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                <p className="retro-text">Our Journey Together</p>
                <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
              </div>
            </div>

            {/* Carousel Container */}
            <div className="relative bg-gradient-to-br from-purple-900 to-pink-900 p-4 rounded-lg border-4 border-dashed" 
                 style={{ borderColor: 'var(--accent)' }}>
              
              {/* Carousel Content */}
              <div className="relative w-full rounded-lg shadow-2xl overflow-hidden" style={{ height: '400px' }}>
                
                {/* Slide 1: First Image */}
                {currentSlide === 0 && (
                  <div className="w-full h-full flex items-center justify-center">
                    <Image 
                      src="/gf-1.jpeg"
                      alt="Beautiful Memory 1"
                      fill
                      style={{ objectFit: 'cover' }}
                      className="rounded-lg"
                    />
                  </div>
                )}

                {/* Slide 2: Second Image */}
                {currentSlide === 1 && (
                  <div className="w-full h-full flex items-center justify-center">
                    <Image 
                      src="/gf-2.jpeg"
                      alt="Beautiful Memory 2"
                      fill
                      style={{ objectFit: 'cover' }}
                      className="rounded-lg"
                    />
                  </div>
                )}

                {/* Slide 3: First Video */}
                {currentSlide === 2 && (
                  <div className="w-full h-full flex items-center justify-center">
                    <video
                      className="w-full h-full rounded-lg object-cover"
                      controls
                      style={{ 
                        filter: 'contrast(1.1) saturate(1.2)',
                        border: '2px solid var(--accent)'
                      }}
                    >
                      <source src="/video-together.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}

                {/* Slide 4: Second Video */}
                {currentSlide === 3 && (
                  <div className="w-full h-full flex items-center justify-center">
                    <video
                      ref={videoRef}
                      className="w-full h-full rounded-lg object-cover"
                      controls
                      style={{ 
                        filter: 'contrast(1.1) saturate(1.2)',
                        border: '2px solid var(--accent)'
                      }}
                    >
                      <source src="/video-together-01.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}

                {/* Navigation Arrows */}
                <div className="absolute inset-y-0 left-2 flex items-center">
                  {currentSlide > 0 && (
                    <button
                      onClick={prevSlide}
                      className="retro-button-secondary p-2 opacity-80 hover:opacity-100"
                    >
                      <Image 
                        src="/left-arrow-pixel-art.svg"
                        alt="Previous"
                        width={24}
                        height={24}
                        style={{ imageRendering: 'pixelated' }}
                      />
                    </button>
                  )}
                </div>

                <div className="absolute inset-y-0 right-2 flex items-center">
                  {currentSlide < totalSlides - 1 && (
                    <button
                      onClick={nextSlide}
                      className="retro-button-secondary p-2 opacity-80 hover:opacity-100"
                    >
                      <Image 
                        src="/right-arrow-pixel-art.svg"
                        alt="Next"
                        width={24}
                        height={24}
                        style={{ imageRendering: 'pixelated' }}
                      />
                    </button>
                  )}
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {[...Array(totalSlides)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full border-2 transition-all ${
                        currentSlide === index 
                          ? 'bg-pink-300 border-pink-300' 
                          : 'bg-transparent border-pink-300 opacity-60 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>

                {/* Slide Counter */}
                <div className="absolute top-4 right-4 retro-small bg-black bg-opacity-50 text-white px-2 py-1 rounded">
                  {currentSlide + 1} / {totalSlides}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sweet Wishes Section */}
        {showWishes && (
          <div className="retro-window animate-pixel-bounce">
            <div className="window-content text-center p-8">
              <div className="mb-6">
                <div className="flex justify-center mb-4">
                  <Image src="/white-speech-buble-pixel-art.svg" alt="Speech" width={80} height={60} style={{ imageRendering: 'pixelated' }} />
                </div>
                <h3 className="retro-title text-lg mb-6">From My Heart to Yours</h3>
              </div>

              <div className="space-y-6 retro-text text-left max-w-2xl mx-auto leading-relaxed">
                <div className="flex items-start gap-3">
                  <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={24} height={24} style={{ imageRendering: 'pixelated' }} className="mt-1" />
                  <p>
                    Every day with you feels like a beautiful adventure. You bring so much joy, laughter, and love into my life.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} className="mt-1" />
                  <p>
                    Through all the ups and downs, the silly moments and the serious ones, you&apos;ve been my constant source of happiness and strength.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} className="mt-1" />
                  <p>
                    I don&apos;t just appreciate you - I celebrate you every single day. You make me want to be the best version of myself.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} className="mt-1" />
                  <p>
                    I have never regretted a single moment of our journey together. Every challenge made us stronger, every laugh made us closer.
                  </p>
                </div>

                <div className="text-center mt-8 p-6 bg-gradient-to-r from-pink-200 to-purple-200 rounded-lg border-2 border-dashed" 
                     style={{ borderColor: 'var(--accent)' }}>
                  <p className="retro-title text-purple-800 mb-2">Happy Birthday, Beautiful!</p>
                  <p className="retro-small text-purple-700">
                    Here&apos;s to many more years of adventures, inside jokes, and endless love. 
                    You&apos;re not just my girlfriend - you&apos;re my best friend, my partner in crime, and my favorite person in the world.
                  </p>
                  <div className="flex justify-center mt-4 gap-2">
                    <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                    <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                    <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={onBack}
                  className="retro-button-secondary flex items-center gap-2"
                >
                  <Image src="/arcade-heart-red-pixel-art.svg" alt="Heart" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                  BACK TO CELEBRATION
                </button>
                
                <div className="retro-small">or</div>
                
                <button 
                  onClick={() => setShowSecretPopup(true)}
                  className="retro-button flex items-center gap-2"
                >
                  <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                  SEE BIRTHDAY PLANS?
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Secret Popup */}
        {showSecretPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="retro-window max-w-lg w-full animate-pixel-bounce">
              <div className="window-content text-center p-6">
                <div className="mb-4">
                  <div className="flex justify-center mb-4">
                    <Image src="/white-speech-buble-pixel-art.svg" alt="Speech" width={64} height={48} style={{ imageRendering: 'pixelated' }} />
                  </div>
                  <h3 className="retro-title text-lg mb-4">🤫 TOP SECRET 🤫</h3>
                </div>

                <div className="space-y-4 retro-text text-sm">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                    <p className="retro-small">CLASSIFIED BIRTHDAY MISSION</p>
                    <Image src="/star-pixel-art.svg" alt="Star" width={20} height={20} style={{ imageRendering: 'pixelated' }} />
                  </div>

                  <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-lg border-2 border-dashed" 
                       style={{ borderColor: 'var(--accent)' }}>
                    <p className="retro-text text-purple-800 mb-3">
                      Oops! This is still a surprise! 🎉
                    </p>
                    <div className="text-left space-y-2 retro-small text-purple-700">
                      <p>• Location: ████████</p>
                      <p>• Time: ██:██ ██</p>
                      <p>• Activity: ████████████</p>
                      <p>• Special surprise: ████████</p>
                    </div>
                    <p className="retro-small text-purple-600 mt-3 italic">
                      &quot;Trust me, it&apos;s going to be amazing!&quot; 😊
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} />
                    <p className="retro-small">Just be ready for the best day ever!</p>
                    <Image src="/pixel-cute-little-3-hearts.svg" alt="Hearts" width={32} height={16} style={{ imageRendering: 'pixelated' }} />
                  </div>
                </div>

                <div className="mt-6 flex gap-3 justify-center">
                  <button 
                    onClick={() => setShowSecretPopup(false)}
                    className="retro-button-secondary"
                  >
                    OKAY, I&apos;LL WAIT! 
                  </button>
                  <button 
                    onClick={() => setShowSecretPopup(false)}
                    className="retro-button flex items-center gap-2"
                  >
                    <Image src="/check-sign-pixel-art.svg" alt="Check" width={16} height={16} style={{ imageRendering: 'pixelated' }} />
                    I TRUST YOU!
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructions for carousel */}
        {!showWishes && (
          <div className="retro-popup text-center p-4 max-w-lg mx-auto">
            <p className="retro-small flex items-center justify-center gap-2">
              <Image src="/star-pixel-art.svg" alt="Star" width={16} height={16} style={{ imageRendering: 'pixelated' }} />
              Swipe through our beautiful memories
              <Image src="/star-pixel-art.svg" alt="Star" width={16} height={16} style={{ imageRendering: 'pixelated' }} />
            </p>
          </div>
        )}
      </div>

      {/* Corner decorations */}
      <div className="absolute bottom-6 left-6 retro-icon animate-pixel-bounce">
        <Image 
          src="/cat-pixel-art.svg"
          alt="Cat"
          width={48}
          height={48}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div className="absolute bottom-6 right-6 retro-icon animate-pixel-bounce" style={{ animationDelay: '0.5s' }}>
        <Image 
          src="/pink-balloon-pixel-art.svg"
          alt="Balloon"
          width={40}
          height={60}
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    </div>
  );
}
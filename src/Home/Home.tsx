import { useState } from 'react';
import picture1 from '../photos/pic1.jpg';

function Home() {
  const [isExploded, setIsExploded] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleUnwrap = () => {
    setIsExploded(true);
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-linear-to-br from-purple-600 via-pink-500 to-red-500 overflow-hidden relative">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes explode {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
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

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-explode {
          animation: explode 2s ease-out forwards;
        }

        .animate-fade-in {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>

      {/* Confetti particles after explosion */}
      {isExploded && (
        <>
          {[...Array(50)].map((_, i) => {
            const angle = (i * 360) / 50;
            const distance = 300 + Math.random() * 200;
            const duration = 1.5 + Math.random() * 1;
            const tx = Math.cos((angle * Math.PI) / 180) * distance;
            const ty = Math.sin((angle * Math.PI) / 180) * distance;
            
            return (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full animate-explode"
                style={{
                  left: '50%',
                  top: '50%',
                  backgroundColor: ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#9370DB'][i % 5],
                  animationDuration: `${duration}s`,
                  transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px))`,
                }}
              />
            );
          })}
        </>
      )}

      {/* Header - Only show when not exploded */}
      {!isExploded && (
        <>
          <div className="absolute top-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
              ⭐ Wishing you a year as amazing as you are! ⭐
            </h1>
          </div>

          {/* Animated "Let's Celebrate" text */}
          <div className="absolute top-32">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 animate-bounce drop-shadow-lg">
              🎉 Let's Celebrate 🎉
            </h2>
          </div>
        </>
      )}

      {/* Gift Box Container - Only show when not exploded */}
      {!isExploded && (
        <div 
          className="relative flex items-center justify-center"
          onMouseEnter={() => setShowButton(true)}
          onMouseLeave={() => setShowButton(false)}
        >
          {/* Gift Box */}
          <div className="relative">
            {/* Gift Box Image Container */}
            <div className="relative animate-float">
              <div className="w-64 h-64 bg-linear-to-br from-amber-800 to-amber-950 rounded-lg shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform">
                {/* Polka dots pattern */}
                <div className="absolute inset-0 grid grid-cols-4 gap-4 p-4">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-3 h-3 bg-yellow-200 rounded-full opacity-60" />
                  ))}
                </div>
                
                {/* Ribbon vertical */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-full bg-linear-to-r from-red-600 to-red-700 shadow-lg" />
                
                {/* Ribbon horizontal */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-12 bg-linear-to-b from-red-600 to-red-700 shadow-lg" />
                
                {/* Bow on top */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-2">
                  <div className="w-10 h-10 bg-red-600 rounded-full shadow-lg animate-pulse" />
                  <div className="w-10 h-10 bg-red-600 rounded-full shadow-lg animate-pulse" style={{ animationDelay: '0.2s' }} />
                </div>
                
                {/* Center decoration */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-red-700 rounded-full shadow-xl flex items-center justify-center z-10">
                  <div className="text-4xl animate-spin" style={{ animationDuration: '3s' }}>🎁</div>
                </div>
              </div>
            </div>

            {/* Unwrap Button */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 z-20 ${
                showButton ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            >
              <button
                onClick={handleUnwrap}
                className="px-8 py-4 bg-linear-to-r from-yellow-400 to-orange-500 text-white font-bold text-xl rounded-full shadow-2xl hover:shadow-yellow-400/50 hover:scale-110 transform transition-all duration-300 border-4 border-white animate-pulse"
              >
                🎊 Unwrap Me! 🎊
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Message with Background Photo */}
      {isExploded && (
        <div 
          className="absolute inset-0 flex items-center justify-center animate-fade-in"
          style={{
            backgroundImage: `url(${picture1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay for better text readability */}
          {/* <div className="absolute inset-0 bg-linear-to-br from-purple-600/70 via-pink-500/70 to-red-500/70" /> */}
          
          {/* Birthday Message */}
          <div className="relative text-center px-4 flex flex-col items-center justify-center">
            <h2 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl mb-6 animate-bounce">
              🎂 Happy Birthday! 🎂
            </h2>
            <p className="text-4xl md:text-5xl text-yellow-300 font-semibold drop-shadow-lg animate-pulse">
              Hope all your wishes come true! ✨
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
import React from 'react';

const Snowfall = () => {
  const snowflakes = Array.from({ length: 35 }, (_, i) => {
    const left = `${(i * 2.9 + (i % 5) * 3) % 100}%`;
    const size = 10 + (i % 4) * 5;
    const duration = 6 + (i % 6) * 2;
    const delay = -(i % 7) * 1.5;
    const opacity = 0.45 + (i % 4) * 0.15;

    return { id: i, left, size, duration, delay, opacity };
  });

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9998,
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes snowfall-fall {
          0% {
            transform: translateY(-10vh) translateX(0) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(18px) rotate(180deg);
          }
          100% {
            transform: translateY(110vh) translateX(-12px) rotate(360deg);
          }
        }
      `}</style>
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            position: 'absolute',
            top: '-10vh',
            left: flake.left,
            fontSize: `${flake.size}px`,
            color: '#ffffff',
            opacity: flake.opacity,
            textShadow: '0 0 6px rgba(255, 255, 255, 0.8)',
            animation: `snowfall-fall ${flake.duration}s linear ${flake.delay}s infinite`,
            userSelect: 'none',
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

export default Snowfall;

import { useState, useEffect } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

const IntroLoader = ({ onComplete }: IntroLoaderProps) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 500);
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#0a0f0d',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        transition: 'opacity 0.5s ease-out',
        opacity: fadeOut ? 0 : 1,
      }}
    >
      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Code brackets icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          marginBottom: '32px',
          animation: 'pulse 2s ease-in-out infinite',
        }}
      >
        <span
          style={{
            fontSize: '48px',
            fontWeight: 300,
            color: '#10b981',
            fontFamily: 'monospace',
          }}
        >
          &lt;
        </span>
        <span
          style={{
            fontSize: '48px',
            fontWeight: 300,
            color: '#10b981',
            fontFamily: 'monospace',
          }}
        >
          &gt;
        </span>
      </div>

      {/* Developer Mode text */}
      <h1
        style={{
          fontSize: '24px',
          fontWeight: 600,
          letterSpacing: '8px',
          color: '#e2e8f0',
          marginBottom: '16px',
          textTransform: 'uppercase',
          fontFamily: 'monospace',
        }}
      >
        DEVELOPER MODE
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: '14px',
          color: '#64748b',
          marginBottom: '32px',
          fontFamily: 'monospace',
        }}
      >
        Entering the terminal...
      </p>

      {/* Progress bar container */}
      <div
        style={{
          width: '200px',
          height: '3px',
          backgroundColor: '#1e293b',
          borderRadius: '4px',
          overflow: 'hidden',
        }}
      >
        {/* Progress bar fill */}
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #10b981 0%, #6366f1 100%)',
            borderRadius: '4px',
            transition: 'width 0.1s ease-out',
            boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)',
          }}
        />
      </div>

      {/* Animated particles/dots */}
      <div
        style={{
          position: 'absolute',
          bottom: '60px',
          display: 'flex',
          gap: '8px',
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              animation: `bounce 1.4s ease-in-out ${i * 0.2}s infinite`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default IntroLoader;

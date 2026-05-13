import { useState, useEffect } from 'react';

interface ExecLoaderProps {
  onComplete: () => void;
}

const ExecLoader = ({ onComplete }: ExecLoaderProps) => {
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
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        transition: 'opacity 0.5s ease-out',
        opacity: fadeOut ? 0 : 1,
      }}
    >
      {/* Animated bars icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '4px',
          marginBottom: '32px',
          height: '40px',
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: '8px',
              backgroundColor: '#1e293b',
              borderRadius: '2px',
              animation: `barPulse 1s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Executive View text */}
      <h1
        style={{
          fontSize: '20px',
          fontWeight: 600,
          letterSpacing: '6px',
          color: '#1e293b',
          marginBottom: '16px',
          textTransform: 'uppercase',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        EXECUTIVE VIEW
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: '14px',
          color: '#94a3b8',
          marginBottom: '32px',
        }}
      >
        Loading business insights...
      </p>

      {/* Progress bar container */}
      <div
        style={{
          width: '200px',
          height: '2px',
          backgroundColor: '#e2e8f0',
          borderRadius: '4px',
          overflow: 'hidden',
        }}
      >
        {/* Progress bar fill */}
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: '#1e293b',
            borderRadius: '4px',
            transition: 'width 0.1s ease-out',
          }}
        />
      </div>

      <style>{`
        @keyframes barPulse {
          0%, 100% { height: 16px; }
          50% { height: 32px; }
        }
      `}</style>
    </div>
  );
};

export default ExecLoader;

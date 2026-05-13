import { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Background highlight glow */}
      <div
        style={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          width: '400px',
          height: '400px',
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.08) 0%, rgba(99, 102, 241, 0.04) 30%, transparent 70%)',
          transition: 'left 0.15s ease-out, top 0.15s ease-out',
          filter: 'blur(2px)',
        }}
      />
    </>
  );
};

export default CustomCursor;

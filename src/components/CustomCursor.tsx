import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cursor = cursorRef.current;

    if (!finePointer.matches || reducedMotion.matches || !cursor) return;

    document.documentElement.classList.add('has-custom-cursor');

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      cursor.style.setProperty('--cursor-x', `${event.clientX}px`);
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`);
      cursor.classList.add('is-visible');
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      const isInteractive = target instanceof Element && Boolean(
        target.closest('a, button, input, textarea, select, summary, [role="button"], [data-cursor-hover]'),
      );

      cursor.classList.toggle('is-hovering', isInteractive);
    };

    const handlePointerDown = () => cursor.classList.add('is-pressed');
    const handlePointerUp = () => cursor.classList.remove('is-pressed');
    const handlePointerLeave = () => cursor.classList.remove('is-visible', 'is-hovering', 'is-pressed');

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span className="custom-cursor__halo" />
      <span className="custom-cursor__dot" />
    </div>
  );
};

export default CustomCursor;

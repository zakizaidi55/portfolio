import { useState, useEffect } from 'react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed bottom-8 right-8 w-[50px] h-[50px] rounded-full gradient-primary text-white border-none cursor-pointer flex items-center justify-center text-xl z-50 shadow-[0_5px_20px_rgba(99,102,241,0.4)] transition-all duration-300 hover:translate-y-[-3px] hover:shadow-[0_8px_25px_rgba(99,102,241,0.5)] ${
        visible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <i className="fas fa-arrow-up" />
    </button>
  );
};

export default BackToTop;

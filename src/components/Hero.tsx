import { useTypewriter } from '../hooks';
import { socialLinks, personalInfo, typewriterTexts } from '../data/portfolioData';
import profileImage from '../assets/Screenshot 2026-10-06 at 1.19.33 AM.png';

const Hero = () => {
  const displayText = useTypewriter(typewriterTexts);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Animation */}
      <div className="absolute inset-0 animate-bg-pulse">
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(99,102,241,0.15)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.15)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(16,185,129,0.1)_0%,transparent_50%)]" />
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)' }} className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="flex-1 max-w-[600px] text-center lg:text-left">
          <span className="inline-block text-lg font-medium text-[#818cf8] mb-2 animate-fade-in">Hello, I'm</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3 animate-fade-in-delay bg-gradient-to-br from-white to-[#818cf8] bg-clip-text text-transparent">
            {personalInfo.name}
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-[#10b981] mb-6 min-h-[2.5rem] animate-fade-in-delay-2">
            <span className="border-r-[3px] border-[#10b981] animate-blink">{displayText}</span>
          </h2>
          <p
            style={{ lineHeight: 1.8 }}
            className="text-lg text-[#94a3b8] mb-10 animate-fade-in-delay-3"
          >
            {personalInfo.summary}
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', marginBottom: '40px' }} className="animate-fade-in-delay-3 justify-center lg:justify-start flex-wrap">
            <button 
              onClick={() => scrollTo('contact')}
              style={{
                padding: '16px 36px',
                fontSize: '17px',
                fontWeight: 600,
                borderRadius: '50px',
                backgroundColor: '#6366f1',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(99, 102, 241, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(99, 102, 241, 0.4)';
              }}
            >
              Get In Touch
            </button>
            <button 
              onClick={() => scrollTo('projects')}
              style={{
                padding: '16px 36px',
                fontSize: '17px',
                fontWeight: 600,
                borderRadius: '50px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              View Projects
            </button>
          </div>

          {/* Social Links */}
          <div className="flex gap-5 justify-center lg:justify-start animate-fade-in-delay-3">
            {[
              { href: socialLinks.github, icon: 'fab fa-github', label: 'GitHub' },
              { href: socialLinks.linkedin, icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
              { href: socialLinks.leetcode, icon: 'fas fa-code', label: 'LeetCode' },
              { href: `mailto:${socialLinks.email}`, icon: 'fas fa-envelope', label: 'Email' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                style={{ width: '50px', height: '50px', fontSize: '22px' }}
                className="flex items-center justify-center rounded-full bg-[#1e293b] text-[#94a3b8] border border-[#475569] hover:bg-[#6366f1] hover:text-white hover:translate-y-[-3px] hover:shadow-[0_10px_20px_rgba(99,102,241,0.3)] transition-all"
              >
                <i className={link.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="flex-1 flex justify-center items-center animate-scale-in">
          <div className="hero-avatar relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px]">
            <div className="absolute inset-0 rounded-full gradient-primary animate-rotate" />
            <div className="absolute inset-1 rounded-full bg-[#0f172a]" />
            <div className="absolute inset-3 rounded-full overflow-hidden shadow-[0_20px_60px_rgba(99,102,241,0.3)]">
              <img 
                src={profileImage} 
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Scroll Down Indicator */}
      <a 
        href="#about" 
        onClick={(e) => { e.preventDefault(); scrollTo('about'); }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#94a3b8] text-2xl animate-bounce"
      >
        <i className="fas fa-chevron-down" />
      </a>
    </section>
  );
};

export default Hero;

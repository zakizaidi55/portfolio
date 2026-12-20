import { useScrollAnimation, useCountUp } from '../hooks';
import { stats, personalInfo } from '../data/portfolioData';
import { useState, useEffect } from 'react';

interface StatCardProps {
  number: number;
  label: string;
  suffix: string;
}

const StatCard = ({ number, label, suffix }: StatCardProps) => {
  const { setRef, isVisible } = useScrollAnimation(0.5);
  const count = useCountUp(number, 2000, isVisible);

  return (
    <div 
      ref={setRef}
      style={{ 
        backgroundColor: '#1e293b', 
        padding: '24px', 
        borderRadius: '16px', 
        textAlign: 'center', 
        border: '1px solid #475569' 
      }}
      className={`transition-all duration-500 hover:translate-y-[-5px] hover:border-[#6366f1] hover:shadow-[0_10px_30px_rgba(99,102,241,0.2)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <span style={{ fontSize: '40px', fontWeight: 800 }} className="gradient-text">{count}</span>
      {suffix && <span style={{ fontSize: '32px', fontWeight: 700, color: '#818cf8' }}>{suffix}</span>}
      <span style={{ display: 'block', marginTop: '8px', fontSize: '14px', color: '#94a3b8' }}>{label}</span>
    </div>
  );
};

const TerminalProfile = () => {
  const [showCursor, setShowCursor] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const profileData = {
    name: personalInfo.name,
    role: personalInfo.title,
    location: personalInfo.location.split(',')[0],
    experience: 4,
    stack: ["TypeScript", "React", "Node.js", "Redis", "AWS", "OpenAI"],
    focus: ["Backend", "Full-Stack", "System Design", "AI/LLM Integration"],
    status: "ready_to_build"
  };

  return (
    <div className="terminal-profile" style={{
      backgroundColor: '#0a0f0d',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid #1e3a2f',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
    }}>
      {/* Terminal Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 16px',
        backgroundColor: '#0d1210',
        borderBottom: '1px solid #1e3a2f',
      }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f57' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#febc2e' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#28c840' }} />
        <span style={{ 
          marginLeft: '12px', 
          color: '#64748b', 
          fontSize: '13px',
          fontFamily: 'monospace'
        }}>
          zaki@dev: ~/about
        </span>
      </div>
      
      {/* Terminal Content */}
      <div className="terminal-content" style={{ padding: '20px', fontFamily: 'monospace', fontSize: '14px', lineHeight: 1.8 }}>
        <div style={{ color: '#6366f1', marginBottom: '16px' }}>
          <span style={{ color: '#6366f1' }}>zaki@dev</span>
          <span style={{ color: '#64748b' }}>:</span>
          <span style={{ color: '#3b82f6' }}>~</span>
          <span style={{ color: '#64748b' }}>$ </span>
          <span style={{ color: '#e2e8f0' }}>cat profile.json</span>
        </div>
        
        <div style={{ color: '#e2e8f0' }}>
          <div>{'{'}</div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"name"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#fbbf24' }}>"{profileData.name}"</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"role"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#fbbf24' }}>"{profileData.role}"</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"location"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#fbbf24' }}>"{profileData.location}, India"</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"experience"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#c084fc' }}>{profileData.experience}</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"stack"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#64748b' }}>[</span>
            {profileData.stack.map((item, i) => (
              <span key={i}>
                <span style={{ color: '#fbbf24' }}>"{item}"</span>
                {i < profileData.stack.length - 1 && <span style={{ color: '#64748b' }}>, </span>}
              </span>
            ))}
            <span style={{ color: '#64748b' }}>],</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"focus"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#64748b' }}>[</span>
            {profileData.focus.map((item, i) => (
              <span key={i}>
                <span style={{ color: '#fbbf24' }}>"{item}"</span>
                {i < profileData.focus.length - 1 && <span style={{ color: '#64748b' }}>, </span>}
              </span>
            ))}
            <span style={{ color: '#64748b' }}>],</span>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span style={{ color: '#6366f1' }}>"status"</span>
            <span style={{ color: '#64748b' }}>: </span>
            <span style={{ color: '#fbbf24' }}>"{profileData.status}"</span>
          </div>
          <div>{'}'}</div>
        </div>
        
        <div style={{ color: '#6366f1', marginTop: '16px' }}>
          <span style={{ color: '#6366f1' }}>zaki@dev</span>
          <span style={{ color: '#64748b' }}>:</span>
          <span style={{ color: '#3b82f6' }}>~</span>
          <span style={{ color: '#64748b' }}>$ </span>
          <span 
            style={{ 
              display: 'inline-block',
              width: '10px', 
              height: '18px', 
              backgroundColor: showCursor ? '#6366f1' : 'transparent',
              marginLeft: '2px',
              verticalAlign: 'middle'
            }} 
          />
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" style={{ paddingTop: 'clamp(72px, 12vw, 120px)', paddingBottom: 'clamp(48px, 9vw, 80px)' }} className="relative">
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)' }}>
        <h2 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 700, textAlign: 'center', marginBottom: 'clamp(32px, 8vw, 60px)' }}>
          About Me
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div className="about-layout">
          {/* Left side - About text */}
          <div>
            <p style={{ marginBottom: '24px', color: '#94a3b8', fontSize: 'clamp(15px, 4vw, 18px)', lineHeight: '1.8' }}>
              I'm a <strong style={{ color: '#818cf8' }}>Software Engineer</strong> who loves building things that actually 
              last.
            </p>
            <p style={{ marginBottom: '24px', color: '#94a3b8', fontSize: 'clamp(15px, 4vw, 18px)', lineHeight: '1.8' }}>
              Over the years, I've worked across <strong style={{ color: '#818cf8' }}>EdTech</strong>, <strong style={{ color: '#818cf8' }}>SaaS</strong>, and <strong style={{ color: '#818cf8' }}>Enterprise 
              products</strong>, helping turn messy, complex ideas into clean, 
              scalable systems. I focus on building strong foundations — 
              thoughtful frontend experiences, reliable backends, and 
              features that solve real problems instead of just sounding 
              impressive.
            </p>
            <p style={{ marginBottom: '24px', color: '#94a3b8', fontSize: 'clamp(15px, 4vw, 18px)', lineHeight: '1.8' }}>
              I care deeply about <strong style={{ color: 'white' }}>structure, security, and simplicity</strong>. Good 
              architecture, to me, means the system still makes sense a year 
              later — and the team enjoys working on it. I've helped 
              modernize old systems, guided teams through change, and built 
              platforms that grow without breaking.
            </p>
            <p style={{ color: '#94a3b8', fontSize: 'clamp(15px, 4vw, 18px)', lineHeight: '1.8' }}>
              I'm not some mythical tech genius. I'm just someone who 
              understands how things fit together — and once I see the vision, 
              I can build almost anything around it.
            </p>
          </div>
          
          {/* Right side - Terminal */}
          <TerminalProfile />
        </div>
        
        {/* Stats grid */}
        <div className="stats-grid" style={{ display: 'grid', gap: 'clamp(12px, 3vw, 20px)' }}>
          <style>{`
            .stats-grid {
              grid-template-columns: repeat(2, 1fr);
            }
            @media (min-width: 768px) {
              .stats-grid {
                grid-template-columns: repeat(4, 1fr);
              }
            }
          `}</style>
          {stats.map((stat, index) => (
            <StatCard key={index} number={stat.number} label={stat.label} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

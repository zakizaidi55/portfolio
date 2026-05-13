import { useScrollAnimation, useCountUp } from '../hooks';
import { stats } from '../data/portfolioData';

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

const About = () => {
  return (
    <section id="about" style={{ paddingTop: '120px', paddingBottom: '80px' }} className="relative">
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: 700, textAlign: 'center', marginBottom: '60px' }}>
          About Me
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '48px', alignItems: 'start' }}>
          <div style={{ 
            backgroundColor: '#1e293b', 
            padding: '32px', 
            borderRadius: '20px', 
            border: '1px solid #475569' 
          }}>
            <p style={{ marginBottom: '20px', color: '#94a3b8', fontSize: '18px', lineHeight: '1.8' }}>
              I'm a passionate <strong style={{ color: '#818cf8' }}>Software Engineer</strong> with expertise in building scalable 
              full-stack applications and backend services. My journey in software development has 
              equipped me with deep knowledge in <strong style={{ color: '#818cf8' }}>Node.js, React, TypeScript, and microservices architecture</strong>.
            </p>
            <p style={{ marginBottom: '20px', color: '#94a3b8', fontSize: '18px', lineHeight: '1.8' }}>
              I specialize in designing high-performance <strong style={{ color: '#818cf8' }}>REST APIs</strong>, implementing 
              <strong style={{ color: '#818cf8' }}> Redis-based caching</strong>, secure authentication systems, and scalable admin platforms. 
              My strong background in <strong style={{ color: '#818cf8' }}>performance optimization</strong> and <strong style={{ color: '#818cf8' }}>system design</strong> 
              helps me develop reliable production-grade applications.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '18px', lineHeight: '1.8' }}>
              Currently working at <strong style={{ color: '#818cf8' }}>Kyndryl</strong> as a Senior Associate-II SDE, where I build 
              enterprise-level internal admin dashboards and microservices-based backend systems.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {stats.map((stat, index) => (
              <StatCard key={index} number={stat.number} label={stat.label} suffix={stat.suffix} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

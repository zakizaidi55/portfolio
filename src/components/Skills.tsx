import { useScrollAnimation } from '../hooks';
import { skillCategories } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" style={{ paddingTop: 'clamp(56px, 9vw, 100px)', paddingBottom: 'clamp(56px, 9vw, 100px)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)' }}>
        <h2 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 700, textAlign: 'center', marginBottom: 'clamp(32px, 8vw, 60px)' }}>
          Technical Skills
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div className="skills-grid-mobile">
          {skillCategories.map((category, index) => {
            const { setRef, isVisible } = useScrollAnimation(0.1);
            return (
              <div
                key={index}
                ref={setRef}
                style={{ 
                  backgroundColor: '#0f172a', 
                  padding: '28px', 
                  borderRadius: '16px', 
                  border: '1px solid #475569',
                  gridColumn: category.fullWidth ? 'span 2' : 'auto'
                }}
                className={`transition-all duration-500 hover:border-[#6366f1] hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <i className={`fas ${category.icon}`} style={{ fontSize: '20px', color: '#818cf8' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'white' }}>{category.name}</h3>
                </div>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px',
                        backgroundColor: 'rgba(99,102,241,0.1)', 
                        padding: '12px 18px', 
                        borderRadius: '12px', 
                        fontSize: '14px',
                        color: '#94a3b8',
                        border: '1px solid rgba(99,102,241,0.2)',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.transform = 'translateY(-4px) scale(1.05)';
                        el.style.boxShadow = '0 12px 28px rgba(99, 102, 241, 0.25)';
                        el.style.borderColor = '#6366f1';
                        el.style.backgroundColor = 'rgba(99,102,241,0.25)';
                        el.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.transform = 'translateY(0) scale(1)';
                        el.style.boxShadow = 'none';
                        el.style.borderColor = 'rgba(99,102,241,0.2)';
                        el.style.backgroundColor = 'rgba(99,102,241,0.1)';
                        el.style.color = '#94a3b8';
                      }}
                    >
                      <span style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '8px', 
                        backgroundColor: 'rgba(99,102,241,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <i className={skill.icon} style={{ color: '#818cf8', fontSize: '14px' }} />
                      </span>
                      <span style={{ fontWeight: 500 }}>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { useScrollAnimation } from '../hooks';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" style={{ paddingTop: 'clamp(56px, 9vw, 100px)', paddingBottom: 'clamp(56px, 9vw, 100px)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)' }}>
        <h2 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 700, textAlign: 'center', marginBottom: 'clamp(32px, 8vw, 60px)' }}>
          Education
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div className="education-grid-mobile" style={{ maxWidth: '950px', margin: '0 auto' }}>
          {education.map((edu, index) => {
            const { setRef, isVisible } = useScrollAnimation(0.1);
            const iconClass = index === 0 ? 'fa-graduation-cap' : 'fa-user-graduate';
            
            return (
              <div
                key={index}
                ref={setRef}
                style={{ 
                  backgroundColor: '#0f172a', 
                  padding: '28px', 
                  borderRadius: '16px', 
                  border: '1px solid #475569'
                }}
                className={`transition-all duration-500 hover:border-[#6366f1] hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    minWidth: '56px',
                    borderRadius: '12px', 
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <i className={`fas ${iconClass}`} style={{ fontSize: '24px', color: 'white' }} />
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '6px', lineHeight: 1.3 }}>{edu.degree}</h3>
                    <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '16px' }}>{edu.institution}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px', 
                        background: 'rgba(99, 102, 241, 0.15)',
                        color: '#818cf8',
                        padding: '6px 14px',
                        borderRadius: '50px',
                        fontSize: '13px',
                        fontWeight: 500
                      }}>
                        <i className="fas fa-calendar" /> {edu.duration}
                      </span>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px', 
                        background: 'rgba(139, 92, 246, 0.15)',
                        color: '#a78bfa',
                        padding: '6px 14px',
                        borderRadius: '50px',
                        fontSize: '13px',
                        fontWeight: 500
                      }}>
                        <i className="fas fa-star" /> CGPA: {edu.cgpa}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;

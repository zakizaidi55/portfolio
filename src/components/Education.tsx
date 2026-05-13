import { useScrollAnimation } from '../hooks';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: 700, textAlign: 'center', marginBottom: '60px' }}>
          Education
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', maxWidth: '950px', margin: '0 auto' }}>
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
                        background: 'rgba(16, 185, 129, 0.15)',
                        color: '#10b981',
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
                        background: 'rgba(245, 158, 11, 0.15)',
                        color: '#f59e0b',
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

import { useScrollAnimation } from '../hooks';
import { experiences, type Experience as ExperienceType } from '../data/portfolioData';

interface TimelineItemProps {
  experience: ExperienceType;
}

const TimelineItem = ({ experience }: TimelineItemProps) => {
  const { setRef, isVisible } = useScrollAnimation(0.1);

  return (
    <div 
      ref={setRef}
      style={{ marginBottom: '24px' }}
      className={`transition-all duration-600 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div style={{ 
        backgroundColor: '#0f172a', 
        padding: '32px', 
        borderRadius: '16px', 
        border: '1px solid #475569' 
      }} className="transition-all duration-300 hover:border-[#6366f1] hover:shadow-xl">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>{experience.company}</h3>
            <h4 style={{ fontSize: '18px', fontWeight: 600, color: '#818cf8', marginBottom: '8px' }}>{experience.position}</h4>
            <span style={{ fontSize: '14px', color: '#64748b' }}>
              <i className="fas fa-map-marker-alt" style={{ marginRight: '6px' }} /> {experience.location}
            </span>
          </div>
          <span style={{ 
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', 
            color: 'white', 
            padding: '10px 20px', 
            borderRadius: '50px', 
            fontSize: '14px', 
            fontWeight: 600,
            whiteSpace: 'nowrap'
          }}>
            {experience.duration}
          </span>
        </div>
        
        <ul style={{ marginBottom: '24px', listStyle: 'none', padding: 0 }}>
          {experience.description.map((item, idx) => (
            <li key={idx} style={{ 
              position: 'relative', 
              paddingLeft: '24px', 
              marginBottom: '12px', 
              color: '#94a3b8', 
              fontSize: '15px', 
              lineHeight: '1.7' 
            }}>
              <span style={{ position: 'absolute', left: 0, color: '#10b981' }}>▹</span>
              {item}
            </li>
          ))}
        </ul>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {experience.technologies.map((tech, idx) => (
            <span key={idx} style={{ 
              backgroundColor: 'rgba(99,102,241,0.15)', 
              color: '#818cf8', 
              padding: '8px 16px', 
              borderRadius: '50px', 
              fontSize: '14px', 
              fontWeight: 500 
            }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" style={{ paddingTop: '100px', paddingBottom: '100px', backgroundColor: '#1e293b' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: 700, textAlign: 'center', marginBottom: '60px' }}>
          Work Experience
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <TimelineItem key={index} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

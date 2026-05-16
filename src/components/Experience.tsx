import { useScrollAnimation } from '../hooks';
import { experiences, type Experience as ExperienceType } from '../data/portfolioData';

// Group experiences by company
interface GroupedExperience {
  company: string;
  location: string;
  roles: {
    position: string;
    duration: string;
    description: string[];
    technologies: string[];
  }[];
}

const groupExperiencesByCompany = (exps: ExperienceType[]): GroupedExperience[] => {
  const grouped: { [key: string]: GroupedExperience } = {};
  
  exps.forEach((exp) => {
    if (!grouped[exp.company]) {
      grouped[exp.company] = {
        company: exp.company,
        location: exp.location,
        roles: [],
      };
    }
    grouped[exp.company].roles.push({
      position: exp.position,
      duration: exp.duration,
      description: exp.description,
      technologies: exp.technologies,
    });
  });
  
  // Return in original order (first occurrence of each company)
  const seen = new Set<string>();
  const result: GroupedExperience[] = [];
  exps.forEach((exp) => {
    if (!seen.has(exp.company)) {
      seen.add(exp.company);
      result.push(grouped[exp.company]);
    }
  });
  
  return result;
};

interface CompanyCardProps {
  groupedExp: GroupedExperience;
}

const CompanyCard = ({ groupedExp }: CompanyCardProps) => {
  const { setRef, isVisible } = useScrollAnimation(0.1);
  const hasMultipleRoles = groupedExp.roles.length > 1;

  return (
    <div 
      ref={setRef}
      style={{ marginBottom: '24px' }}
      className={`transition-all duration-600 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div 
        style={{ 
          backgroundColor: '#0f172a', 
          padding: 'clamp(12px, 3vw, 32px)', 
          borderRadius: '16px', 
          border: '1px solid #475569' 
        }} 
        className="transition-all duration-300 hover:border-[#6366f1] hover:shadow-xl"
      >
        {/* Company Header */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap',
          alignItems: 'center', 
          justifyContent: 'space-between', 
          gap: '8px', 
          marginBottom: '20px', 
          paddingBottom: '12px', 
          borderBottom: '1px solid #334155' 
        }}>
          <div>
            <h3 style={{ fontSize: 'clamp(18px, 4vw, 24px)', fontWeight: 700, color: 'white', marginBottom: '4px' }}>
              {groupedExp.company}
            </h3>
            <span style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <i className="fas fa-map-marker-alt" /> {groupedExp.location}
            </span>
          </div>

        </div>

        {/* Roles Timeline */}
        <div style={{ position: 'relative' }}>
          {hasMultipleRoles && (
            <div style={{ 
              position: 'absolute', 
              left: '6px', 
              top: '20px', 
              bottom: '20px', 
              width: '2px', 
              background: 'linear-gradient(180deg, #6366f1 0%, #8b5cf6 100%)', 
              borderRadius: '2px' 
            }} />
          )}
          
          {groupedExp.roles.map((role, roleIdx) => (
            <div 
              key={roleIdx} 
              style={{ 
                paddingLeft: hasMultipleRoles ? 'clamp(20px, 4vw, 32px)' : '0',
                position: 'relative',
                marginBottom: roleIdx !== groupedExp.roles.length - 1 ? '20px' : '0',
                paddingBottom: roleIdx !== groupedExp.roles.length - 1 ? '20px' : '0',
                borderBottom: roleIdx !== groupedExp.roles.length - 1 ? '1px solid rgba(51,65,85,0.5)' : 'none'
              }}
            >
              {/* Timeline dot */}
              {hasMultipleRoles && (
                <div style={{ 
                  position: 'absolute', 
                  left: '0', 
                  top: '4px', 
                  width: '14px', 
                  height: '14px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', 
                  border: '2px solid #0f172a' 
                }} />
              )}
              
              {/* Role Header */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '8px', 
                marginBottom: '16px' 
              }}>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}>
                  <h4 style={{ fontSize: 'clamp(16px, 3vw, 18px)', fontWeight: 600, color: '#818cf8', flex: '1 1 auto', minWidth: '150px' }}>
                    {role.position}
                  </h4>
                  <span style={{ 
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', 
                    color: 'white', 
                    padding: '6px 12px', 
                    borderRadius: '50px', 
                    fontSize: 'clamp(11px, 2vw, 13px)', 
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}>
                    {role.duration}
                  </span>
                </div>
              </div>
              
              {/* Description */}
              <ul style={{ marginBottom: '16px', listStyle: 'none', padding: 0 }}>
                {role.description.map((item, idx) => (
                  <li key={idx} style={{ 
                    position: 'relative', 
                    paddingLeft: '18px', 
                    marginBottom: '8px', 
                    color: '#94a3b8', 
                    fontSize: 'clamp(13px, 2.5vw, 15px)', 
                    lineHeight: '1.6',
                    wordBreak: 'break-word'
                  }}>
                    <span style={{ position: 'absolute', left: 0, color: '#6366f1' }}>▹</span>
                    {item}
                  </li>
                ))}
              </ul>
              
              {/* Technologies */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {role.technologies.map((tech, idx) => (
                  <span key={idx} style={{ 
                    backgroundColor: 'rgba(99,102,241,0.15)', 
                    color: '#818cf8', 
                    padding: '4px 10px', 
                    borderRadius: '50px', 
                    fontSize: 'clamp(11px, 2vw, 13px)', 
                    fontWeight: 500 
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const groupedExperiences = groupExperiencesByCompany(experiences);

  return (
    <section id="experience" style={{ paddingTop: 'clamp(48px, 8vw, 100px)', paddingBottom: 'clamp(48px, 8vw, 100px)', backgroundColor: '#1e293b' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(12px, 3vw, 32px)', paddingRight: 'clamp(12px, 3vw, 32px)' }}>
        <h2 style={{ fontSize: 'clamp(24px, 5vw, 42px)', fontWeight: 700, textAlign: 'center', marginBottom: 'clamp(32px, 6vw, 60px)' }}>
          Work Experience
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div>
          {groupedExperiences.map((groupedExp, index) => (
            <CompanyCard key={index} groupedExp={groupedExp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

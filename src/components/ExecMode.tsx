import profileImg from '../assets/Screenshot 2026-10-06 at 1.19.33 AM.png';
import { 
  personalInfo, 
  socialLinks, 
  experiences, 
  skillCategories, 
  education,
  projects
} from '../data/portfolioData';

// Brand colors for skill icons
const skillColors: Record<string, { color: string; bg: string }> = {
  'JavaScript': { color: '#f7df1e', bg: '#fef9c3' },
  'TypeScript': { color: '#3178c6', bg: '#dbeafe' },
  'Java': { color: '#ed8b00', bg: '#fef3c7' },
  'C/C++': { color: '#00599c', bg: '#dbeafe' },
  'Node.js': { color: '#339933', bg: '#dcfce7' },
  'Express.js': { color: '#000000', bg: '#f1f5f9' },
  'React.js': { color: '#61dafb', bg: '#f5ebe0' },
  'Next.js': { color: '#000000', bg: '#f1f5f9' },
  'Redux': { color: '#764abc', bg: '#ede9fe' },
  'Redis': { color: '#dc382d', bg: '#fee2e2' },
  'Tailwind CSS': { color: '#38bdf8', bg: '#e0f2fe' },
  'Jest': { color: '#c21325', bg: '#fee2e2' },
  'MongoDB': { color: '#47a248', bg: '#dcfce7' },
  'PostgreSQL': { color: '#336791', bg: '#dbeafe' },
  'Git': { color: '#f05032', bg: '#fee2e2' },
  'GitHub Actions': { color: '#2088ff', bg: '#dbeafe' },
  'Docker': { color: '#2496ed', bg: '#dbeafe' },
  'AWS EC2': { color: '#ff9900', bg: '#fef3c7' },
  'Postman': { color: '#ff6c37', bg: '#ffedd5' },
  'JIRA': { color: '#0052cc', bg: '#dbeafe' },
  'REST API Design': { color: '#6366f1', bg: '#eef2ff' },
  'Authentication & Authorization': { color: '#8b5cf6', bg: '#ede9fe' },
  'System Design': { color: '#6366f1', bg: '#eef2ff' },
  'Low-Level Design (LLD)': { color: '#8b5cf6', bg: '#ede9fe' },
  'Performance Optimization': { color: '#ef4444', bg: '#fee2e2' },
  'Agile & Scrum': { color: '#22c55e', bg: '#dcfce7' },
};

const getSkillColor = (skillName: string) => {
  return skillColors[skillName] || { color: '#6366f1', bg: '#eef2ff' };
};

const ExecMode = () => {
  const whatIBring = [
    { title: 'End-to-End Ownership', description: 'From architecture design to production deployment — I own the full lifecycle, not just code.' },
    { title: 'Scalability Mindset', description: 'Built systems handling 100K+ daily requests. I think in load balancers, caches, and queues.' },
    { title: 'Startup Speed + Enterprise Quality', description: 'Move fast without breaking things. Clean code, proper tests, and documentation.' },
    { title: 'Cross-Functional Communication', description: 'Translate between business goals and technical solutions. Effective with PMs, designers, and leadership.' },
  ];

  return (
    <div className="exec-mode" style={{
      minHeight: '100vh', 
      backgroundColor: '#f8fafc',
      color: '#1e293b',
      paddingBottom: '60px'
    }}>
      {/* Header */}
      <header className="exec-header" style={{
        backgroundColor: 'white',
        borderBottom: '3px solid #6366f1',
        padding: '16px 0',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="exec-header-inner" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 24px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>zaki.dev</span>
          <nav className="exec-nav">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a 
                key={item}
                href={`#exec-${item.toLowerCase()}`}
                style={{ color: '#64748b', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}
                className="hover:text-[#6366f1] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="exec-main" style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(20px, 5vw, 40px) clamp(16px, 4vw, 24px)' }}>
        {/* Profile Section */}
        <section 
          id="exec-about"
          className="exec-profile"
          style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            padding: 'clamp(18px, 5vw, 32px)',
            marginBottom: '24px',
            border: '1px solid #e2e8f0'
          }}
        >
          <div className="exec-profile-layout">
            <div className="exec-profile-heading">
              <img
                src={profileImg}
                alt={personalInfo.name}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '12px',
                  objectFit: 'cover'
                }}
              />
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                  {personalInfo.name}
                </h1>
                <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '16px' }}>
                  {personalInfo.title}
                </p>
              </div>
            </div>
            <div className="exec-profile-copy">
              <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', marginBottom: '12px' }}>
                About Me
              </h3>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7, marginBottom: '12px' }}>
                I build software that scales. Over the past 4 years, I've gone from writing my first API to architecting
                systems that serve thousands of requests daily. Based in {personalInfo.location.split(',')[0]}, I work across the full stack:
                Node.js, React, cloud infrastructure. But what I really do is turn messy business problems into clean,
                maintainable code.
              </p>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Currently at Kyndryl as a Software Development Engineer 2, I lead the design and development of enterprise-scale
                backend systems. I work on real-time platforms with a strong focus on
                performance, reliability, and clean architecture. Hands-on by nature, I contribute across system
                design and backend engineering, building systems that developers actually enjoy working with.
              </p>
              
              <div className="exec-profile-links" style={{ display: 'flex', gap: '16px' }}>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', textDecoration: 'none', fontSize: '14px' }}>
                  <i className="fab fa-linkedin" style={{ color: '#6366f1' }} /> LinkedIn
                </a>
                <a href={`mailto:${socialLinks.email}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', textDecoration: 'none', fontSize: '14px' }}>
                  <i className="fas fa-envelope" style={{ color: '#6366f1' }} /> {socialLinks.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* What I Bring */}
        <section style={{ 
          backgroundColor: 'white', 
          borderRadius: '16px', 
          padding: '32px',
          marginBottom: '24px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ 
              backgroundColor: '#eef2ff', 
              color: '#6366f1', 
              padding: '4px 12px', 
              borderRadius: '6px', 
              fontSize: '12px',
              fontWeight: 600 
            }}>01</span>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase' }}>
              What I Bring to the Table
            </h2>
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {whatIBring.map((item, idx) => (
              <li key={idx} style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '12px', 
                marginBottom: '16px',
                paddingBottom: '16px',
                borderBottom: idx < whatIBring.length - 1 ? '1px solid #f1f5f9' : 'none'
              }}>
                <span style={{ color: '#6366f1', marginTop: '2px' }}>•</span>
                <div>
                  <strong style={{ color: '#1e293b', fontWeight: 600 }}>{item.title}:</strong>{' '}
                  <span style={{ color: '#64748b' }}>{item.description}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Technical Expertise */}
        <section 
          id="exec-skills"
          style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            padding: '32px',
            marginBottom: '24px',
            border: '1px solid #e2e8f0'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ 
              backgroundColor: '#eef2ff', 
              color: '#6366f1', 
              padding: '4px 12px', 
              borderRadius: '6px', 
              fontSize: '12px',
              fontWeight: 600 
            }}>02</span>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Technical Expertise
            </h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {skillCategories.map((category, idx) => (
              <div key={idx}>
                <h3 style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                  // {category.name}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {category.skills.map((skill, sidx) => {
                    const colors = getSkillColor(skill.name);
                    return (
                      <div 
                        key={sidx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '12px 18px',
                          backgroundColor: 'white',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          fontSize: '14px',
                          color: '#475569',
                          cursor: 'pointer',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;
                          el.style.transform = 'translateY(-4px) scale(1.02)';
                          el.style.boxShadow = `0 12px 28px ${colors.color}25, 0 4px 8px ${colors.color}15`;
                          el.style.borderColor = colors.color;
                          el.style.backgroundColor = colors.bg;
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;
                          el.style.transform = 'translateY(0) scale(1)';
                          el.style.boxShadow = 'none';
                          el.style.borderColor = '#e2e8f0';
                          el.style.backgroundColor = 'white';
                        }}
                      >
                        <span style={{ 
                          width: '32px', 
                          height: '32px', 
                          borderRadius: '8px', 
                          backgroundColor: colors.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className={skill.icon} style={{ color: colors.color, fontSize: '16px' }} />
                        </span>
                        <span style={{ fontWeight: 500 }}>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section style={{ 
          backgroundColor: 'white', 
          borderRadius: '16px', 
          padding: 'clamp(20px, 4vw, 32px)',
          marginBottom: '24px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ 
              backgroundColor: '#eef2ff', 
              color: '#6366f1', 
              padding: '4px 12px', 
              borderRadius: '6px', 
              fontSize: '12px',
              fontWeight: 600 
            }}>03</span>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Professional Experience
            </h2>
          </div>
          
          {/* Group experiences by company */}
          {(() => {
            // Create grouped structure
            const grouped: { company: string; location: string; roles: typeof experiences }[] = [];
            const seen = new Set<string>();
            
            experiences.forEach((exp) => {
              if (!seen.has(exp.company)) {
                seen.add(exp.company);
                grouped.push({
                  company: exp.company,
                  location: exp.location,
                  roles: experiences.filter(e => e.company === exp.company)
                });
              }
            });
            
            return grouped.map((group, groupIdx) => (
              <div 
                key={groupIdx}
                style={{ 
                  marginBottom: groupIdx < grouped.length - 1 ? '28px' : '0',
                  paddingBottom: groupIdx < grouped.length - 1 ? '28px' : '0',
                  borderBottom: groupIdx < grouped.length - 1 ? '1px solid #e2e8f0' : 'none'
                }}
              >
                {/* Company Header */}
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap',
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid #f1f5f9'
                }}>
                  <div>
                    <h3 style={{ fontSize: 'clamp(16px, 3vw, 18px)', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                      {group.company}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#94a3b8' }}>{group.location}</p>
                  </div>

                  {groupIdx === 0 && (
                    <span style={{ backgroundColor: '#6366f1', color: 'white', padding: '4px 12px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>
                      CURRENT
                    </span>
                  )}
                </div>

                {/* Roles within company */}
                <div style={{ position: 'relative', marginLeft: group.roles.length > 1 ? '8px' : '0' }}>
                  {/* Timeline line */}
                  {group.roles.length > 1 && (
                    <div style={{ 
                      position: 'absolute', 
                      left: '4px', 
                      top: '20px', 
                      bottom: '20px', 
                      width: '2px', 
                      background: 'linear-gradient(180deg, #6366f1 0%, #c7d2fe 100%)',
                      borderRadius: '2px'
                    }} />
                  )}
                  
                  {group.roles.map((exp, idx) => (
                    <div 
                      key={idx}
                      style={{ 
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        paddingLeft: group.roles.length > 1 ? '28px' : '0',
                        position: 'relative',
                        marginBottom: idx < group.roles.length - 1 ? '20px' : '0',
                        paddingBottom: idx < group.roles.length - 1 ? '20px' : '0',
                        borderBottom: idx < group.roles.length - 1 ? '1px dashed #e2e8f0' : 'none'
                      }}
                    >
                      {/* Timeline dot */}
                      {group.roles.length > 1 && (
                        <div style={{ 
                          position: 'absolute', 
                          left: '0', 
                          top: '4px', 
                          width: '10px', 
                          height: '10px', 
                          borderRadius: '50%', 
                          backgroundColor: idx === 0 ? '#6366f1' : '#c7d2fe',
                          border: '2px solid white',
                          boxShadow: '0 0 0 2px ' + (idx === 0 ? '#6366f1' : '#e2e8f0')
                        }} />
                      )}
                      
                      <div style={{ minWidth: '100px', flexShrink: 0 }}>
                        <p style={{ fontSize: '12px', color: '#6366f1', fontWeight: 600, marginBottom: '2px' }}>{exp.duration}</p>
                      </div>
                      
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <h4 style={{ fontSize: 'clamp(14px, 2.5vw, 15px)', fontWeight: 600, color: '#1e293b', marginBottom: '10px' }}>
                          {exp.position}
                        </h4>
                        
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                          {exp.description.slice(0, 3).map((item, didx) => (
                            <li key={didx} style={{ 
                              display: 'flex', 
                              alignItems: 'flex-start', 
                              gap: '8px',
                              fontSize: 'clamp(12px, 2vw, 13px)',
                              color: '#64748b',
                              marginBottom: '6px',
                              lineHeight: 1.6
                            }}>
                              <span style={{ color: '#6366f1', marginTop: '2px', flexShrink: 0 }}>•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ));
          })()}
        </section>

        {/* Key Projects */}
        <section 
          id="exec-projects"
          style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            padding: '32px',
            marginBottom: '24px',
            border: '1px solid #e2e8f0'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ 
              backgroundColor: '#eef2ff', 
              color: '#6366f1', 
              padding: '4px 12px', 
              borderRadius: '6px', 
              fontSize: '12px',
              fontWeight: 600 
            }}>04</span>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Key Projects
            </h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            {projects.map((project, idx) => (
              <div 
                key={idx}
                style={{
                  padding: '20px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                className="hover:border-[#6366f1] hover:shadow-lg"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <span style={{ 
                    backgroundColor: idx === 0 ? '#6366f1' : '#f1f5f9', 
                    color: idx === 0 ? 'white' : '#64748b', 
                    padding: '4px 10px', 
                    borderRadius: '4px', 
                    fontSize: '11px',
                    fontWeight: 600 
                  }}>
                    0{idx + 1} / {idx === 0 ? 'ED-TECH' : 'DEVELOPER TOOL'}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b', marginBottom: '8px' }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, marginBottom: '16px' }}>
                  {project.description.slice(0, 120)}...
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {project.technologies.slice(0, 5).map((tech, tidx) => (
                    <span 
                      key={tidx}
                      style={{
                        padding: '4px 10px',
                        backgroundColor: tidx < 2 ? '#10b981' : '#f1f5f9',
                        color: tidx < 2 ? 'white' : '#64748b',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 500
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    backgroundColor: '#1e293b',
                    color: 'white',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 500,
                    textDecoration: 'none'
                  }}
                  className="hover:bg-[#334155] transition-colors"
                >
                  View Demo →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section style={{ 
          backgroundColor: 'white', 
          borderRadius: '16px', 
          padding: '32px',
          marginBottom: '24px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ 
              backgroundColor: '#ecfdf5', 
              color: '#10b981', 
              padding: '4px 12px', 
              borderRadius: '6px', 
              fontSize: '12px',
              fontWeight: 600 
            }}>05</span>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Education
            </h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            {education.map((edu, idx) => (
              <div key={idx} style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', marginBottom: '4px' }}>{edu.degree}</h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>{edu.institution}</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span style={{ fontSize: '12px', color: '#10b981' }}>{edu.duration}</span>
                  <span style={{ fontSize: '12px', color: '#f59e0b' }}>CGPA: {edu.cgpa}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section 
          id="exec-contact"
          style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            padding: '32px',
            border: '1px solid #e2e8f0'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Get in Touch
            </h2>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
          </div>
          
          <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b', marginBottom: '12px' }}>
            Let's build something together
          </h3>
          <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px', lineHeight: 1.7 }}>
            I'm always interested in discussing new projects, creative ideas, or opportunities to be part of something impactful.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '16px 20px',
              border: '1px solid #e2e8f0',
              borderRadius: '8px'
            }}>
              <span style={{ width: '100px', fontSize: '12px', color: '#94a3b8', fontWeight: 500, letterSpacing: '0.5px' }}>LINKEDIN</span>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#10b981', textDecoration: 'none', fontSize: '14px' }}>
                linkedin.com/in/zaki-zaidi
              </a>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '16px 20px',
              border: '1px solid #e2e8f0',
              borderRadius: '8px'
            }}>
              <span style={{ width: '100px', fontSize: '12px', color: '#94a3b8', fontWeight: 500, letterSpacing: '0.5px' }}>LOCATION</span>
              <span style={{ color: '#10b981', fontSize: '14px' }}>{personalInfo.location}</span>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '16px 20px',
              border: '1px solid #e2e8f0',
              borderRadius: '8px'
            }}>
              <span style={{ width: '100px', fontSize: '12px', color: '#94a3b8', fontWeight: 500, letterSpacing: '0.5px' }}>EMAIL</span>
              <a href={`mailto:${socialLinks.email}`} style={{ color: '#10b981', textDecoration: 'none', fontSize: '14px' }}>
                {socialLinks.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '24px',
        borderTop: '1px solid #e2e8f0'
      }}>
        <p style={{ fontSize: '13px', color: '#64748b' }}>
          zaki.dev · <span style={{ color: '#94a3b8' }}>built with code</span> · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default ExecMode;

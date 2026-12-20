import { useScrollAnimation } from '../hooks';
import { projects } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" style={{ paddingTop: 'clamp(56px, 9vw, 100px)', paddingBottom: 'clamp(56px, 9vw, 100px)', backgroundColor: '#1e293b' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)' }}>
        <h2 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 700, textAlign: 'center', marginBottom: 'clamp(32px, 8vw, 60px)' }}>
          Featured Projects
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <div className="projects-grid-mobile">
          {projects.map((project, index) => {
            const { setRef, isVisible } = useScrollAnimation(0.1);
            return (
              <div
                key={index}
                ref={setRef}
                style={{ 
                  backgroundColor: '#0f172a', 
                  borderRadius: '16px', 
                  border: '1px solid #475569',
                  overflow: 'hidden'
                }}
                className={`transition-all duration-500 hover:border-[#6366f1] hover:shadow-xl hover:-translate-y-2 group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Project Header with gradient */}
                <div className="project-art-mobile" style={{ 
                  height: '180px', 
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  <i className={`fas fa-${project.icon}`} style={{ fontSize: '56px', color: 'white', opacity: 0.9 }} />
                  
                  {/* Hover overlay with links */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '16px',
                    opacity: 0,
                    transition: 'opacity 0.3s'
                  }} className="project-overlay-mobile group-hover:!opacity-100">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        backgroundColor: '#6366f1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '20px'
                      }}
                      className="hover:bg-[#4f46e5] hover:scale-110 transition-all"
                    >
                      <i className="fab fa-github" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          backgroundColor: '#6366f1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: '20px'
                        }}
                        className="hover:bg-[#4f46e5] hover:scale-110 transition-all"
                      >
                        <i className="fas fa-external-link-alt" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Content */}
                <div style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'white', marginBottom: '12px' }}>{project.title}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.7, marginBottom: '20px' }}>{project.description}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} style={{ 
                        backgroundColor: 'rgba(99,102,241,0.15)', 
                        color: '#818cf8', 
                        padding: '6px 14px', 
                        borderRadius: '50px', 
                        fontSize: '13px', 
                        fontWeight: 500 
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <ul style={{ borderTop: '1px solid #475569', paddingTop: '16px', listStyle: 'none', margin: 0, padding: '16px 0 0 0' }}>
                    {project.features.map((feature, idx) => (
                      <li key={idx} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        fontSize: '14px', 
                        color: '#94a3b8', 
                        marginBottom: '10px' 
                      }}>
                        <span style={{ color: '#10b981' }}>▹</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

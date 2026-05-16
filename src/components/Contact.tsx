import { socialLinks, personalInfo } from '../data/portfolioData';

const Contact = () => {
  return (
    <section id="contact" style={{ paddingTop: 'clamp(64px, 10vw, 100px)', paddingBottom: 'clamp(64px, 10vw, 100px)', backgroundColor: '#1e293b' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(16px, 4vw, 32px)', paddingRight: 'clamp(16px, 4vw, 32px)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 700, marginBottom: '24px' }}>
          Get In Touch
          <span style={{ display: 'block', width: '60px', height: '4px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', margin: '16px auto 0', borderRadius: '2px' }}></span>
        </h2>
        
        <p style={{ color: '#94a3b8', fontSize: 'clamp(15px, 3vw, 18px)', maxWidth: '600px', margin: '0 auto 48px', lineHeight: 1.7, padding: '0 8px' }}>
          I'm currently open to new opportunities. Whether you have a question or just want to say hi, 
          feel free to reach out!
        </p>
        
        <div className="contact-grid" style={{ display: 'grid', gap: 'clamp(16px, 4vw, 32px)', marginBottom: '48px', textAlign: 'left' }}>
          <style>{`
            .contact-grid {
              grid-template-columns: 1fr;
            }
            @media (min-width: 768px) {
              .contact-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
          `}</style>
          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: 'fa-envelope', label: 'Email', value: socialLinks.email, href: `mailto:${socialLinks.email}` },
              { icon: 'fa-phone', label: 'Phone', value: socialLinks.phone, href: `tel:${socialLinks.phone.replace(/\s/g, '')}` },
              { icon: 'fa-map-marker-alt', label: 'Location', value: personalInfo.location },
            ].map((item) => (
              <div 
                key={item.label} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px', 
                  backgroundColor: '#0f172a', 
                  padding: '20px 24px', 
                  borderRadius: '16px', 
                  border: '1px solid #475569'
                }}
                className="transition-all duration-300 hover:border-[#6366f1]"
              >
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  minWidth: '50px',
                  borderRadius: '12px', 
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className={`fas ${item.icon}`} style={{ fontSize: '20px', color: 'white' }} />
                </div>
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '4px' }}>{item.label}</span>
                  {item.href ? (
                    <a 
                      href={item.href} 
                      style={{ color: 'white', fontWeight: 500, fontSize: '15px', textDecoration: 'none' }}
                      className="hover:text-[#818cf8] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span style={{ color: 'white', fontWeight: 500, fontSize: '15px' }}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div style={{ 
            backgroundColor: '#0f172a', 
            padding: '28px', 
            borderRadius: '16px', 
            border: '1px solid #475569'
          }}>
            <h4 style={{ fontSize: '18px', fontWeight: 600, color: 'white', marginBottom: '20px' }}>Connect with me</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { href: socialLinks.github, icon: 'fab fa-github', label: 'GitHub' },
                { href: socialLinks.linkedin, icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
                { href: socialLinks.leetcode, icon: 'fas fa-code', label: 'LeetCode' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    color: 'white',
                    fontWeight: 500,
                    fontSize: '15px',
                    textDecoration: 'none'
                  }}
                  className="transition-all duration-300 hover:border-[#6366f1] hover:translate-x-1"
                >
                  <i className={link.icon} style={{ fontSize: '20px', color: '#818cf8' }} />
                  <span>{link.label}</span>
                  <i className="fas fa-arrow-right" style={{ marginLeft: 'auto', color: '#64748b', fontSize: '14px' }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <a
          href={`mailto:${socialLinks.email}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '16px 40px',
            fontSize: '18px',
            fontWeight: 600,
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            color: 'white',
            textDecoration: 'none',
            boxShadow: '0 4px 15px rgba(99,102,241,0.4)'
          }}
          className="hover:-translate-y-1 hover:shadow-xl transition-all"
        >
          <i className="fas fa-paper-plane" /> Say Hello
        </a>
      </div>
    </section>
  );
};

export default Contact;

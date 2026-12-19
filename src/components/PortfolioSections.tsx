import { education, experiences, personalInfo, projects, skillCategories, socialLinks, stats } from '../data/portfolioData';

const SectionHeading = ({ eyebrow, title, dark = false }: { eyebrow: string; title: string; dark?: boolean }) => (
  <div className={`section-heading${dark ? ' section-heading-dark' : ''}`}>
    <p className="section-eyebrow"><span />{eyebrow}</p>
    <h2>{title}</h2>
  </div>
);

export const About = () => (
  <section id="about" className="section section-paper about-section">
    <div className="content-wrap">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Good work starts with curiosity." />
      <div className="about-grid">
        <div className="about-copy">
          <p className="about-lede">I’m a software engineer who likes making complex things feel simple.</p>
          <p>{personalInfo.summary}</p>
          <p>From modernizing enterprise tools to building AI-powered products, I care about the details that make software useful: clear interfaces, reliable systems, and a thoughtful experience from end to end.</p>
          <a className="text-link" href="#experience">A bit of my journey <span>↘</span></a>
        </div>
        <div className="about-note">
          <span className="note-pin" />
          <p className="note-label">CURRENTLY INTO</p>
          <p className="note-quote">Building things that are <em>useful, human,</em> and a little bit delightful.</p>
          <div className="note-signoff">— ZAKI <span>✳</span></div>
        </div>
      </div>
      <div className="stats-row">
        {stats.map((stat, index) => (
          <div className="stat-item" key={stat.label}>
            <span className="stat-index">0{index + 1}</span>
            <strong>{stat.number}{stat.suffix}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Experience = () => (
  <section id="experience" className="section section-ink experience-section">
    <div className="content-wrap">
      <SectionHeading eyebrow="WHERE I’VE BEEN" title="A few chapters so far." dark />
      <div className="experience-list">
        {experiences.map((item, index) => (
          <article className="experience-item" key={`${item.company}-${item.position}`}>
            <div className="experience-index">0{index + 1}</div>
            <div className="experience-main">
              <div className="experience-topline"><p>{item.company} <span>· {item.location}</span></p><span className="experience-date">{item.duration}</span></div>
              <h3>{item.position}</h3>
              <ul>{item.description.slice(0, 4).map((line) => <li key={line}>{line}</li>)}</ul>
              <div className="tag-list">{item.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
            </div>
            <span className="experience-spark" aria-hidden="true">✳</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Skills = () => (
  <section id="skills" className="section section-paper skills-section">
    <div className="content-wrap">
      <SectionHeading eyebrow="MY EVERYDAY TOOLKIT" title="Tools for turning ideas into real things." />
      <p className="section-intro">A mix of frontend craft, backend thinking, and the tools that help ship reliable software.</p>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <article className={`skill-card${index === 0 ? ' skill-card-featured' : ''}`} key={category.name}>
            <div className="skill-card-top"><span className="skill-icon"><i className={`fas ${category.icon}`} /></span><span className="skill-card-number">0{index + 1}</span></div>
            <h3>{category.name}</h3>
            <div className="skill-pills">{category.skills.map((skill) => <span className="skill-pill" key={skill.name}><i className={skill.icon} />{skill.name}</span>)}</div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Projects = () => (
  <section id="projects" className="section section-orange projects-section">
    <div className="content-wrap">
      <SectionHeading eyebrow="SELECTED WORK" title="Things I’ve helped bring to life." />
      <p className="section-intro">A few experiments and products that show how I think, build, and solve problems.</p>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className={`project-art project-art-${index + 1}`}>
              <span className="project-art-index">PROJECT / 0{index + 1}</span>
              <i className={`fas fa-${project.icon}`} aria-hidden="true" />
              <span className="project-art-orbit" aria-hidden="true">✳</span>
            </div>
            <div className="project-content">
              <div className="project-heading"><span>0{index + 1}</span><h3>{project.title}</h3></div>
              <p>{project.description}</p>
              <div className="tag-list">{project.technologies.slice(0, 5).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
              <div className="project-links">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">SOURCE CODE <span>↗</span></a>
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">LIVE PROJECT <span>↗</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Education = () => (
  <section id="education" className="section section-paper education-section">
    <div className="content-wrap">
      <SectionHeading eyebrow="THE FOUNDATIONS" title="Always learning, always building." />
      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-card" key={item.degree}>
            <span className="education-year">{item.duration}</span>
            <div className="education-icon"><i className={`fas ${index === 0 ? 'fa-graduation-cap' : 'fa-book-open'}`} /></div>
            <div className="education-info"><h3>{item.degree}</h3><p>{item.institution}</p></div>
            <span className="education-score">CGPA <strong>{item.cgpa}</strong></span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Contact = () => (
  <section id="contact" className="section section-ink contact-section">
    <div className="content-wrap contact-wrap">
      <SectionHeading eyebrow="HAVE A GOOD ONE IN MIND?" title="Let’s make it happen." dark />
      <p className="contact-copy">I’m open to interesting roles, collaborations, and conversations about building useful things. My inbox is always open.</p>
      <a className="contact-email" href={`mailto:${socialLinks.email}`}>{socialLinks.email}<span>↗</span></a>
      <div className="contact-bottom">
        <span className="contact-location"><i className="fas fa-location-dot" /> {personalInfo.location}</span>
        <div className="contact-socials">
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
          <a href={socialLinks.leetcode} target="_blank" rel="noopener noreferrer">LEETCODE ↗</a>
        </div>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner"><a href="#home" className="footer-brand">ZZ<span>✳</span></a><p>DESIGNED WITH INTENTION. BUILT WITH CODE.</p><span>© {new Date().getFullYear()} ZAKI ZAIDI</span></div>
  </footer>
);
import { personalInfo } from '../data/portfolioData';
import profileImage from '../assets/zaki.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-kicker"><span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITY <span className="hero-location"></span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow">HELLO, I'M</p>
            <h1><span>{personalInfo.name.split(' ')[0]}</span><span className="hero-last-name">{personalInfo.name.split(' ')[1]}<i>.</i></span></h1>
            <div className="hero-role"><span className="hero-star">✳</span> SOFTWARE ENGINEER <span className="role-divider">/</span> FULL-STACK DEVELOPER</div>
            <p className="hero-summary">I build thoughtful digital experiences and dependable systems—from the first interface to the APIs behind it.</p>
            <div className="hero-actions">
              <a className="button button-orange" href="#projects">EXPLORE MY WORK <span>↘</span></a>
              <a className="button button-ghost" href="#contact">LET'S TALK <span>↗</span></a>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-stamp">BUILT WITH<br />CURIOSITY <span>✳</span></div>
            <div className="hero-portrait"><img src={profileImage} alt={personalInfo.name} /></div>
            <div className="portrait-caption"><span>THE HUMAN BEHIND THE CODE</span><span>✳ 04+ YEARS BUILDING</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#about" aria-label="Scroll to About">↓</a><span>01 — 07</span></div>
      </div>
    </section>
  );
};

export default Hero;

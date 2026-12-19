import { useState } from 'react';
import { useActiveSection } from '../hooks';
import { navItems } from '../data/portfolioData';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" aria-label="Zaki Zaidi — home" onClick={() => handleNavClick('home')}>
          <span className="brand-mark">ZZ</span>
          <span className="brand-name">Zaki Zaidi</span>
        </a>
        <span className="header-note">SOFTWARE ENGINEER <i aria-hidden="true">✳</i> BANGALORE, INDIA</span>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
      </div>
      <nav id="site-navigation" className={`menu-panel${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <p className="menu-caption">TAKE A LOOK AROUND</p>
        <ul>
          {navItems.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={(event) => { event.preventDefault(); handleNavClick(item.id); }}
              >
                <span className="menu-index">0{index + 1}</span>{item.label}<span className="menu-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="menu-footer">LET'S MAKE SOMETHING GOOD.</p>
      </nav>
    </header>
  );
};

export default Navbar;

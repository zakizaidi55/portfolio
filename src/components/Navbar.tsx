import { useState } from 'react';
import { useNavbarScroll, useActiveSection } from '../hooks';
import { navItems } from '../data/portfolioData';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useNavbarScroll();
  const activeSection = useActiveSection();

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0f172a]/95 backdrop-blur-md shadow-lg' : ''
    }`} style={{ padding: scrolled ? '16px 0' : '24px 0' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ fontSize: '32px', fontWeight: 800 }} className="gradient-text" onClick={() => handleNavClick('home')}>
          ZZ
        </a>

        <ul className={`flex gap-10 md:flex ${
          menuOpen 
            ? 'fixed left-0 top-[80px] flex-col bg-[#0f172a]/98 backdrop-blur-md w-full text-center py-8 gap-0' 
            : 'hidden md:flex'
        }`}>
          {navItems.map((item) => (
            <li key={item.id} className={menuOpen ? 'py-4' : ''}>
              <a
                href={`#${item.id}`}
                style={{ fontSize: '16px', fontWeight: 500 }}
                className={`relative transition-colors py-2 ${
                  activeSection === item.id ? 'text-[#818cf8]' : 'text-[#94a3b8] hover:text-[#818cf8]'
                }`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] transition-all duration-300 ${
                  activeSection === item.id ? 'w-full' : 'w-0'
                }`} />
              </a>
            </li>
          ))}
        </ul>

        <div 
          className={`flex md:hidden flex-col cursor-pointer gap-1.5 ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

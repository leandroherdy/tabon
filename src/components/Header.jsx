import { useHeaderScroll } from '../hooks/useHeaderScroll.js';
import { navLinks } from '../data/content.js';
import './Header.css';

function Header() {
  const scrolled = useHeaderScroll(60);

  return (
    <header className={scrolled ? 'is-scrolled' : ''}>
      <a href="#" className="logo-mark">
        <span className="tab">Tab</span>
        <span className="space" />
        <span className="on-wrap">
          <span className="on">On</span>
          <span className="indicator" />
        </span>
      </a>
      <nav>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href="#cta" className="btn-cta">
          Falar com especialista
        </a>
      </nav>
    </header>
  );
}

export default Header;

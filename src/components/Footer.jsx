import { footerLinks } from '../data/content.js';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand-block">
          <a href="#" className="footer-logo">
            <span className="fl-tab">Tab</span>
            <span className="fl-gap" />
            <span className="fl-on">
              On
              <span className="fl-dot" />
            </span>
          </a>
          <p>
            IA, automação e tecnologia para empresas que querem crescer com
            inteligência.
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Empresa</h4>
            {footerLinks.empresa.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h4>Contato</h4>
            {footerLinks.contato.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} Tab On. Todos os direitos reservados.</span>
        <span className="footer-domain">tabon.com.br</span>
      </div>
    </footer>
  );
}

export default Footer;

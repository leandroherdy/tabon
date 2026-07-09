import { contactInfo } from '../data/content.js';
import './Cta.css';

function Cta() {
  return (
    <section id="cta">
      <div className="cta-glow" aria-hidden="true" />
      <div className="cta-inner">
        <div className="cta-brand fade-up">
          <span className="cb-tab">Tab</span>
          <span className="cb-space" />
          <span className="cb-on">On</span>
        </div>
        <h2 className="cta-headline fade-up">
          Coloque sua empresa em modo on.
        </h2>
        <p className="cta-sub fade-up">
          Fale com nosso time e veja como a Tab On pode ajudar sua empresa a
          automatizar processos, aplicar inteligência artificial e ganhar
          mais eficiência.
        </p>
        <div className="cta-btns fade-up">
          <a href={`mailto:${contactInfo.email}`} className="btn-primary">
            Agendar conversa
          </a>
          <a href={contactInfo.whatsapp} className="btn-ghost">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Cta;

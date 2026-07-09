import { heroMetrics } from '../data/content.js';
import './Hero.css';

function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-radial" aria-hidden="true" />

      {/* Marca gigante fantasma ao fundo */}
      <div className="hero-brand-bg" aria-hidden="true">
        <span className="bg-tab">Tab</span>
        <span className="bg-space"> </span>
        <span className="bg-on">On</span>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="dot" />
          Inteligência artificial para empresas
        </div>

        <div className="hero-logotype" aria-label="Tab On">
          <span className="ht">Tab</span>
          <span className="hon">On</span>
        </div>

        <p className="hero-tagline">IA · Automação · Integração · Dados</p>

        <p className="hero-desc">
          Transformamos processos manuais em fluxos inteligentes, conectados e
          escaláveis — usando tecnologia, dados e inteligência artificial.
        </p>

        <div className="hero-actions">
          <a href="#solucoes" className="btn-primary">
            Conhecer soluções
          </a>
          <a href="#cta" className="btn-ghost">
            Falar com especialista
          </a>
        </div>

        <div className="hero-metrics">
          {heroMetrics.map((metric) => (
            <div className="hm-item" key={metric.label}>
              <div className="hm-value">
                {metric.highlight && <span className="blue">+</span>}
                {metric.value.replace('+', '')}
                <span className="hm-suffix">{metric.suffix}</span>
              </div>
              <div className="hm-label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;

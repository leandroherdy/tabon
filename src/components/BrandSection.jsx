import './BrandSection.css';

function BrandSection() {
  return (
    <section id="tecnologia" className="brand-section">
      <div className="brand-full">
        <div className="brand-left fade-up">
          <div className="brand-wordmark-large">
            <span className="bwl-tab">Tab</span>
            <span className="bwl-on">On</span>
          </div>
        </div>
        <div className="brand-right fade-up">
          <p>
            A <strong>Tab On</strong> combina inteligência artificial,
            automação, integrações e dados para criar soluções práticas,
            seguras e eficientes para empresas que precisam{' '}
            <strong>ganhar escala</strong>.
          </p>
          <p className="brand-right-meta">
            IA aplicada · Automação de processos · Integração via APIs ·
            Tratamento de dados · Dashboards · Soluções personalizadas
          </p>
        </div>
      </div>
    </section>
  );
}

export default BrandSection;

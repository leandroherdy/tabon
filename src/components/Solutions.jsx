import { solutions } from '../data/content.js';
import './Solutions.css';

function Solutions() {
  return (
    <section id="solucoes">
      <div className="sol-inner">
        <div className="section-header fade-up">
          <div className="sh-left">
            <div className="section-kicker">Soluções</div>
            <h2 className="section-title">
              Soluções inteligentes para
              <br />
              empresas que querem escalar.
            </h2>
          </div>
          <p className="sh-right">
            Cada solução é desenhada para eliminar gargalos reais e gerar
            resultado concreto na operação da sua empresa.
          </p>
        </div>
        <div className="sol-grid">
          {solutions.map((item) => (
            <div className="sol-cell fade-up" key={item.number}>
              <div className="sol-n">{item.number}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Solutions;

import { steps } from '../data/content.js';
import './HowItWorks.css';

function HowItWorks() {
  return (
    <section id="como">
      <div className="como-inner">
        <div className="section-header fade-up">
          <div className="sh-left">
            <div className="section-kicker">Como funciona</div>
            <h2 className="section-title">
              Do processo manual
              <br />
              ao fluxo inteligente.
            </h2>
          </div>
          <p className="sh-right">
            Metodologia clara, sem burocracia. Da análise inicial à operação
            automatizada, em 4 etapas.
          </p>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <div className="step-item fade-up" key={step.number}>
              <div className="step-num-circle">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

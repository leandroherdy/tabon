import { trustPills } from '../data/content.js';
import './Trust.css';

function Trust() {
  return (
    <section id="confianca">
      <div className="trust-inner">
        <div className="section-kicker">Por que a Tab On</div>
        <h2 className="section-title fade-up">
          Criada para empresas que precisam ganhar eficiência.
        </h2>
        <p className="trust-sub">
          Pensada para empresas que querem reduzir tarefas manuais, melhorar
          processos, integrar sistemas e usar IA de forma prática no dia a
          dia.
        </p>
        <div className="trust-grid">
          {trustPills.map((pill) => (
            <div className="trust-pill fade-up" key={pill}>
              <span className="tp-dot" />
              {pill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trust;

import { manifestoCards } from '../data/content.js';
import {
  WorkflowIcon,
  AiIcon,
  IntegrationIcon,
  DataIcon,
} from './icons/ManifestoIcons.jsx';
import './Manifesto.css';

const manifestoIconMap = {
  workflow: WorkflowIcon,
  ai: AiIcon,
  integration: IntegrationIcon,
  data: DataIcon,
};

function Manifesto() {
  return (
    <section id="manifesto">
      <div className="manifesto-inner">
        <div className="manifesto-left fade-up">
          <div className="manifesto-brand-display">
            <span className="mbd-tab">Tab</span>
            <span className="mbd-on">On</span>
          </div>
          <p className="manifesto-tagline-large">
            Onde existe <strong>processo manual</strong>, existe uma
            oportunidade de automação.
            <br />
            <br />
            A Tab On conecta tecnologia, inteligência e dados para que sua
            empresa trabalhe <strong>mais inteligente</strong> — não mais
            difícil.
          </p>
        </div>
        <div className="manifesto-right">
          {manifestoCards.map((card) => {
            const Icon = manifestoIconMap[card.icon];
            return (
              <div className="manifesto-card fade-up" key={card.title}>
                <div className="mc-icon">
                  <Icon />
                </div>
                <div className="mc-body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Manifesto;

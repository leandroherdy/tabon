import { tickerItems } from '../data/content.js';
import './Ticker.css';

// Duplicamos os itens para criar o efeito de loop contínuo e sem emendas.
const loopedItems = [...tickerItems, ...tickerItems];

function Ticker() {
  return (
    <div id="statement">
      <div className="statement-ticker" aria-hidden="true">
        {loopedItems.map((item, index) => (
          <span key={`${item.text}-${index}`}>
            <span className={item.accent ? 'ticker-item accent' : 'ticker-item'}>
              {item.text}
            </span>
            <span className="ticker-sep"> · </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Ticker;

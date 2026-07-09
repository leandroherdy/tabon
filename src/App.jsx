import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Ticker from './components/Ticker.jsx';
import Manifesto from './components/Manifesto.jsx';
import Solutions from './components/Solutions.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import BrandSection from './components/BrandSection.jsx';
import Trust from './components/Trust.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';
import { useFadeUpOnScroll } from './hooks/useFadeUpOnScroll.js';

function App() {
  // Ativa a animação de revelação (fade-up) para todas as seções da página.
  useFadeUpOnScroll();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Manifesto />
        <Solutions />
        <HowItWorks />
        <BrandSection />
        <Trust />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;

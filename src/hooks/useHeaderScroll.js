import { useEffect, useState } from 'react';

/**
 * Retorna `true` quando a página foi rolada além do limiar informado.
 * Usado para intensificar o blur/opacidade do header fixo no scroll.
 */
export function useHeaderScroll(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}

import { useEffect } from 'react';

/**
 * Observa todos os elementos com a classe `.fade-up` dentro do documento
 * e adiciona a classe `.visible` (com leve atraso escalonado) assim que
 * entram na viewport. Replica o comportamento do IntersectionObserver
 * usado na versão estática do site.
 */
export function useFadeUpOnScroll(deps = []) {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up:not(.visible)');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            setTimeout(() => target.classList.add('visible'), index * 60);
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

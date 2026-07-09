// Ícones SVG usados nos cards do manifesto, extraídos como componentes
// reutilizáveis e nomeados por significado (não por posição).

export function WorkflowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

export function AiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  );
}

export function IntegrationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="1.8" strokeLinecap="round">
      <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.5 2.5 0 1 0 15.5 5a2.5 2.5 0 0 0-1.04.22L8.41 9.33A2.5 2.5 0 1 0 8.5 14c.76 0 1.44-.3 1.96-.77l7.13 4.16A2.5 2.5 0 1 0 18 16.08z" />
    </svg>
  );
}

export function DataIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 17.5h7M17.5 14v7" />
    </svg>
  );
}


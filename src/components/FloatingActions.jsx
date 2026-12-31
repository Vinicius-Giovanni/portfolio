import { useState, useEffect, useRef } from 'react';
import './FloatingActions.css';

const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/5511999999999',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.4 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.1.2-.2.3 0 .6.3.5.8 1.1 1.4 1.5.7.4.8.3 1 .1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.7 1.4-.5.4-1.1.5-1.8.3-1.6-.4-3.1-1.4-4.2-2.9-.9-1.2-1.3-2.4-1.1-3.4.1-.4.2-.6.4-.8Z"
           stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 11v5M8 8v.01M12 16v-3c0-1.1.9-2 2-2s2 .9 2 2v3M12 11v5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="4.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="12"
          cy="12"
          r="3.8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'curriculo',
    label: 'Currículo',
    href: '/curriculo-vinicius.pdf',
    download: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5L14 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 3.5v5h4.5M9 13h6M9 16.5h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);

  const containerRef = useRef(null);
  const hasInteractedRef = useRef(false);

  // Quique gravitacional após 5s caso o usuário ainda não tenha clicado
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteractedRef.current) {
        setIsBouncing(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Fecha ao clicar fora ou pressionar ESC
  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = () => {
    hasInteractedRef.current = true;
    setIsBouncing(false);
    setHasOpened(true);
    setIsOpen((prev) => !prev);
  };

  const stackStateClass = isOpen
    ? 'is-open'
    : hasOpened
      ? 'is-closing'
      : '';

  return (
    <div
      ref={containerRef}
      className="fab-container"
      aria-label="Acesso rápido a redes e currículo"
    >
      {/* Pilha de 5 círculos com animação Órbita / Micro-Arco */}
      <ul className={`fab-stack ${stackStateClass}`} aria-hidden={!isOpen}>
        {SOCIAL_LINKS.map((item, index) => {
          const stepFromBottom = index + 1;

          return (
            <li
              key={item.id}
              className="fab-item"
              style={{
                '--index': index,
                '--rev-index': SOCIAL_LINKS.length - 1 - index,
                '--step': stepFromBottom,
              }}
            >
              <a
                href={item.href}
                className="fab-bubble"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                download={item.download || undefined}
                tabIndex={isOpen ? 0 : -1}
                aria-label={item.label}
                onClick={() => setIsOpen(false)}
              >
                <span className="fab-tooltip" aria-hidden="true">
                  {item.label}
                </span>
                <span className="fab-bubble-icon">{item.icon}</span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* Botão Principal: Bento Minimalista de 4 Pontos -> ✕ */}
      <button
        type="button"
        className={`fab-trigger ${isOpen ? 'is-active' : ''} ${isBouncing ? 'is-bouncing' : ''}`}
        onClick={handleToggle}
        onAnimationEnd={() => setIsBouncing(false)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fechar conexões rápidas' : 'Abrir conexões rápidas'}
      >
        <svg
          className="fab-bento-svg"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Os 4 pontos do Bento Minimalista */}
          <g className="fab-bento-dots">
            <circle cx="7.5" cy="7.5" r="1.6" fill="currentColor" />
            <circle cx="16.5" cy="7.5" r="1.6" fill="currentColor" />
            <circle cx="7.5" cy="16.5" r="1.6" fill="currentColor" />
            <circle cx="16.5" cy="16.5" r="1.6" fill="currentColor" />
          </g>

          {/* Cruz minimalista que nasce quando os pontos giram */}
          <g className="fab-bento-close">
            <path
              d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </button>
    </div>
  );
}

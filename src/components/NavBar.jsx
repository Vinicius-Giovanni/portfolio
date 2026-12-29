import { useState, useEffect, useRef } from 'react';
import './NavBar.css';

const NAV_ITEMS = [
  { label: 'SOBRE', href: '#sobre' },
  { label: 'CONTATOS', href: '#contatos' },
  { label: 'INSIGHTS', href: '#insights' },
  { label: 'PROJETOS', href: '#projetos' },
];

// Tempo que a NavBar fica visível após parar de scrollar para cima (em ms)
const AUTO_HIDE_MS = 2500;

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const hideTimerRef = useRef(null);
  const isHoveringRef = useRef(false);
  const isMenuOpenRef = useRef(false);

  useEffect(() => {
    isMenuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const startAutoHideTimer = () => {
      clearHideTimer();
      hideTimerRef.current = setTimeout(() => {
        const topThreshold = window.innerHeight * 0.03;
        if (
          window.scrollY > topThreshold &&
          !isHoveringRef.current &&
          !isMenuOpenRef.current
        ) {
          setIsVisible(false);
        }
      }, AUTO_HIDE_MS);
    };

    const handleScroll = () => {
      if (isMenuOpenRef.current) return;

      const currentScrollY = window.scrollY;
      const topThreshold = window.innerHeight * 0.03;
      const delta = currentScrollY - lastScrollY.current;

      if (Math.abs(delta) < 2) return;

      if (currentScrollY <= topThreshold) {
        clearHideTimer();
        setIsVisible(true);
      } else if (delta > 0) {
        clearHideTimer();
        setIsVisible(false);
      } else if (delta < 0) {
        setIsVisible(true);
        startAutoHideTimer();
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearHideTimer();
    };
  }, []);

  const handleMouseEnter = () => {
    isHoveringRef.current = true;
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    const topThreshold = window.innerHeight * 0.03;
    if (window.scrollY > topThreshold && !isMenuOpenRef.current) {
      hideTimerRef.current = setTimeout(() => {
        if (
          !isHoveringRef.current &&
          !isMenuOpenRef.current &&
          window.scrollY > topThreshold
        ) {
          setIsVisible(false);
        }
      }, AUTO_HIDE_MS);
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="navbar-wrapper">
      <header
        className={`navbar ${isVisible || isMenuOpen ? 'navbar--visible' : 'navbar--hidden'}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <nav className="navbar-inner" aria-label="Navegação principal">
          {/* Links alinhados à esquerda com flecha surgindo apenas no hover */}
          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="navbar-link">
                  <span>{item.label}</span>
                  <svg
                    className="navbar-link-arrow"
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 14V2M8 2L3 7M8 2L13 7"
                      stroke="#000000"
                      strokeWidth="1.2"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>
              </li>
            ))}
          </ul>


          {/* Retângulo fill 0%, stroke #000000 bem fininha e flecha magnética em 50º */}
          <a href="#contatos" className="navbar-cta">
            <span>Vamos Colaborar</span>
            <span className="cta-arrow-slot" aria-hidden="true">
              <svg
                className="navbar-cta-arrow cta-arrow--primary"
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M8 14V2M8 2L3 7M8 2L13 7"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="square"
                />
              </svg>
              <svg
                className="navbar-cta-arrow cta-arrow--clone"
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M8 14V2M8 2L3 7M8 2L13 7"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </a>


          {/* Botão Sanduíche (3 linhas — aparece só no mobile) */}
          <button
            type="button"
            className={`navbar-burger ${isMenuOpen ? 'navbar-burger--open' : ''}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Menu de navegação"
          >
            <span className="burger-line" />
            <span className="burger-line" />
            <span className="burger-line" />
          </button>
        </nav>
      </header>

      {/* Fundo escuro leve ao abrir a gaveta lateral */}
      <div
        className={`drawer-backdrop ${isMenuOpen ? 'drawer-backdrop--open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* NavBar Lateral Mobile com as mesmas opções */}
      <aside
        className={`mobile-drawer ${isMenuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="drawer-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="drawer-link" onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contatos" className="drawer-cta" onClick={closeMenu}>
          <span>Vamos Colaborar</span>
          <svg
            className="drawer-cta-arrow"
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 14V2M8 2L3 7M8 2L13 7"
              stroke="#000000"
              strokeWidth="1.1"
              strokeLinecap="square"
            />
          </svg>
        </a>
      </aside>
    </div>
  );
}

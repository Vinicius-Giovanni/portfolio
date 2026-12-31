import { useState, useRef, useEffect, useCallback } from 'react';
import './Reviews.css';

const AUTOPLAY_INTERVAL_MS = 4500;
const DRAG_THRESHOLD_PX = 6;

const REVIEWS_DATA = [
  {
    id: 'leonardo-camargo',
    quote:
      '“Tive a satisfação de trabalhar diretamente com este profissional, sendo seu gestor direto, e posso afirmar que é um talento diferenciado. Autodidata, analítico, comunicativo e com excelente relacionamento interpessoal, destaca-se pela capacidade de aprender rapidamente, identificar oportunidades e transformar desafios em soluções eficientes…”',
    author: 'Leonardo Camargo',
    role: 'Coordenador de Operações · Grupo Casas Bahia',
    avatar: '/clients/leonardo.svg',
    initials: 'LC',
    linkedinUrl: 'https://www.linkedin.com/in/leonardo-camargo-783407146/',
  },
  {
    id: 'jonathan-maciel',
    quote:
      '“Profissional de alta performance, com excelente capacidade de transformar desafios em soluções eficientes. Possui forte conhecimento em Power BI, Excel e automação, e desenvolve ferramentas que facilitam o dia a dia da operação…”',
    author: 'Jonathan Maciel',
    role: 'Supervisor de Operações · Grupo Casas Bahia',
    avatar: '/clients/jonathan.svg',
    initials: 'JM',
    linkedinUrl: 'https://www.linkedin.com/in/jonathan-maciel-b0049a280/',
  },
  {
    id: 'edmilson-silva',
    quote:
      '“Vinícius, você é um ótimo profissional, com altas habilidades em desenvolver ferramentas que facilitam nossas visões operacionais.”',
    author: 'Edmilson Silva',
    role: 'Coordenador de Operações Logísticas · Grupo Casas Bahia',
    avatar: '/clients/edmilson.svg',
    initials: 'ES',
    linkedinUrl: 'https://www.linkedin.com/in/edmilson-silva-31b461141/',
  },
  {
    id: 'patino-pedro-dyer',
    quote:
      '“Tive a oportunidade de trabalhar com este colega e posso destacar seu profissionalismo, comprometimento e dedicação às atividades desempenhadas. É uma pessoa responsável, colaborativa e sempre disposta a contribuir para o bom desempenho da equipe…”',
    author: 'Patiño Pedro Dyer',
    role: 'Assistente Administrativo · Grupo Casas Bahia',
    avatar: '/clients/patino.svg',
    initials: 'PP',
    linkedinUrl: 'https://www.linkedin.com/in/pati%C3%B1o-pedro-dyer-1430081a6/',
  },
];

function LinkedInWordmark({ className = '' }) {
  return (
    <span className={`linkedin-wordmark ${className}`} aria-label="LinkedIn">
      <span className="linkedin-word-text">Linked</span>
      <svg
        className="linkedin-in-badge"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <path
          d="M7.2 9.8V18H4.5V9.8H7.2ZM5.85 5.5C6.8 5.5 7.5 6.2 7.5 7.1C7.5 8 6.8 8.7 5.85 8.7C4.9 8.7 4.2 8 4.2 7.1C4.2 6.2 4.9 5.5 5.85 5.5ZM19.8 13.3V18H17.1V13.8C17.1 12.7 16.7 12 15.7 12C14.9 12 14.4 12.5 14.2 13.1C14.1 13.3 14.1 13.6 14.1 13.9V18H11.4C11.4 18 11.44 10.6 11.4 9.8H14.1V11C14.5 10.4 15.2 9.6 16.7 9.6C18.6 9.6 19.8 10.8 19.8 13.3Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

export default function Reviews() {
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const dragStateRef = useRef({
    isDown: false,
    moved: false,
    startX: 0,
    startClientX: 0,
    scrollLeft: 0,
  });

  const scrollToCard = useCallback((index) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll('.review-card');
    const safeIndex = ((index % cards.length) + cards.length) % cards.length;
    const target = cards[safeIndex];
    if (!target) return;

    const trackPaddingLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(
      maxScroll,
      Math.max(0, target.offsetLeft - trackPaddingLeft),
    );

    track.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  }, []);

  // Sincroniza a barra de progresso continuamente com a posição dos cards
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const updateProgress = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) {
        setScrollRatio(0);
        setActiveIndex(0);
        activeIndexRef.current = 0;
        return;
      }

      const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
      const computedIndex = Math.round(ratio * (REVIEWS_DATA.length - 1));

      setScrollRatio(ratio);
      setActiveIndex(computedIndex);
      activeIndexRef.current = computedIndex;
    };

    updateProgress();
    track.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      track.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Auto-rolagem respeita trava manual (isLocked), hover/foco temporário e prefers-reduced-motion
  useEffect(() => {
    if (isLocked || isHovered) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || dragStateRef.current.isDown) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      const reachedEnd = maxScroll > 0 && track.scrollLeft >= maxScroll - 6;

      if (reachedEnd) {
        scrollToCard(0);
      } else {
        scrollToCard(activeIndexRef.current + 1);
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isLocked, isHovered, scrollToCard]);

  const handleMouseDown = (event) => {
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      isDown: true,
      moved: false,
      startX: event.pageX - track.offsetLeft,
      startClientX: event.clientX,
      scrollLeft: track.scrollLeft,
    };
  };

  const handleMouseLeaveOrUp = () => {
    dragStateRef.current.isDown = false;
  };

  const handleMouseMove = (event) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.isDown) return;

    if (
      Math.abs(event.clientX - dragStateRef.current.startClientX) >=
      DRAG_THRESHOLD_PX
    ) {
      dragStateRef.current.moved = true;
    }

    event.preventDefault();
    const x = event.pageX - track.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.25;
    track.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const toggleCardLock = (index) => {
    setIsLocked((prevLocked) => {
      const nextLocked = !prevLocked;
      if (nextLocked) {
        scrollToCard(index);
      }
      return nextLocked;
    });
  };

  const handleBubbleClick = (event, index) => {
    // Se houve arraste horizontal, ignora o clique no fim do gesto
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }

    // Preserva abertura normal do link "Ver no LinkedIn"
    if (event.target.closest('a')) return;

    toggleCardLock(index);
  };

  const handleBubbleKeyDown = (event, index) => {
    if (event.target.closest('a')) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCardLock(index);
    }
  };

  const segmentWidthPercent = 100 / REVIEWS_DATA.length;
  const maxTranslatePercent = (REVIEWS_DATA.length - 1) * 100;

  return (
    <section
      id="sobre"
      className="reviews-section"
      aria-labelledby="reviews-heading"
    >
      {/* Cabeçalho Superior Centralizado */}
      <header className="reviews-header">
        <h2 id="reviews-heading" className="reviews-title">
          <span className="reviews-title-regular">Resultados reais,</span>
          <span className="reviews-title-medium">
            validados por quem vive a operação.
          </span>
        </h2>

        <div className="reviews-verified">
          <span>100% Verificado no</span>
          <LinkedInWordmark className="reviews-verified-logo" />
        </div>
      </header>

      {/* Corpo no mesmo plano visual (#FAFAFA) */}
      <div
        className="reviews-body"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          handleMouseLeaveOrUp();
          setIsHovered(false);
        }}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={() => setIsHovered(false)}
      >
        <div className="reviews-left">
          <svg
            className="reviews-quote-icon"
            viewBox="0 0 64 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M25.6 0L16.4 22.8H26.8V48H0V22.8L11.6 0H25.6ZM62.8 0L53.6 22.8H64V48H37.2V22.8L48.8 0H62.8Z"
              fill="#808080"
              fillOpacity="0.75"
            />
          </svg>

          <p className="reviews-subtitle">
            O que dizem líderes e parceiros de negócio
          </p>

          <div
            className="reviews-progress-bar"
            role="tablist"
            aria-label="Navegação de depoimentos"
          >
            <span
              className="reviews-progress-thumb"
              style={{
                width: `${segmentWidthPercent}%`,
                transform: `translate3d(${scrollRatio * maxTranslatePercent}%, 0, 0)`,
              }}
            />
            {REVIEWS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Ver depoimento de ${item.author}`}
                className="reviews-progress-hit"
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>
        </div>

        {/* Trilha de cards com Click-to-Lock */}
        <div
          ref={trackRef}
          className="reviews-track"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseLeaveOrUp}
          onMouseMove={handleMouseMove}
        >
          {REVIEWS_DATA.map((review, idx) => {
            const showPausedBadge = isLocked && activeIndex === idx;

            return (
              <article key={review.id} className="review-card">
                <div className="review-bubble-shadow">
                  <div
                    className={`review-bubble ${showPausedBadge ? 'is-locked' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isLocked}
                    aria-label={
                      isLocked
                        ? `Depoimento de ${review.author} pausado. Clique para retomar a rolagem automática`
                        : `Clique para pausar a rolagem no depoimento de ${review.author}`
                    }
                    onClick={(event) => handleBubbleClick(event, idx)}
                    onKeyDown={(event) => handleBubbleKeyDown(event, idx)}
                  >
                    {/* Micro-selo discreto visível apenas quando travado manualmente */}
                    <span
                      className={`review-lock-badge ${showPausedBadge ? 'is-visible' : ''}`}
                      aria-hidden={!showPausedBadge}
                    >
                      <span className="review-lock-bars" aria-hidden="true" />
                      Pausado
                    </span>

                    <p className="review-quote-text">{review.quote}</p>

                    <a
                      href={review.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="review-linkedin-link"
                    >
                      <span>Ver no</span>
                      <LinkedInWordmark className="review-card-logo" />
                    </a>
                  </div>

                  <svg
                    className="review-bubble-tail"
                    viewBox="0 0 58 46"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0H58C36 0 18 16 4.5 42.5C2.5 46.2 0 44.8 0 40.5V0Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </div>

                <footer className="review-author">
                  <div className="review-avatar">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.author}
                        loading="lazy"
                      />
                    ) : (
                      <span
                        className="review-avatar-initials"
                        aria-hidden="true"
                      >
                        {review.initials}
                      </span>
                    )}
                  </div>

                  <div className="review-author-meta">
                    <strong className="review-author-name">
                      {review.author}
                    </strong>
                    <span className="review-author-role">{review.role}</span>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

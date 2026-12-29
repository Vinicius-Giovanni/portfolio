import { useState, useEffect, useRef } from 'react';
import './Hero.css';

// Proporção de referência do Figma (sem travar limites fixos de tela)
const REF_DIAGONAL = Math.hypot(1440, 1030);
const HEX_PROPORTION = 90 / REF_DIAGONAL;
const HEX_BASE_OPACITY = 0.2;
const HEX_GLOW_OPACITY = 0.34;
const HERO_IMAGE_SRC = '/images/vinicius.svg';

// Controle de velocidade e cascata
const TYPING_CHAR_MS = 22; // Velocidade constante por caractere (sem pausas)
const CASCADE_STEP_MS = 200; // Intervalo entre o 1º, 2º e 3º bloco após o fim da digitação

const TYPING_TEXTS = [
  'Olá,',
  'Eu sou o Vinícius',
  'Arquiteto de Fluxos Tech-Native. Transformando processos manuais em operações inteligentes.',
];

const TOTAL_CHARS = TYPING_TEXTS.reduce((acc, text) => acc + text.length, 0);

function useFluidTypewriter(texts, charMs = 22, startDelay = 120) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [globalChars, setGlobalChars] = useState(
    reducedMotion ? TOTAL_CHARS : 0
  );
  const [started, setStarted] = useState(reducedMotion);
  const lastCountRef = useRef(reducedMotion ? TOTAL_CHARS : 0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let rafId;
    const timer = setTimeout(() => {
      setStarted(true);
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const nextCount = Math.min(TOTAL_CHARS, Math.floor(elapsed / charMs));

        if (nextCount !== lastCountRef.current) {
          lastCountRef.current = nextCount;
          setGlobalChars(nextCount);
        }

        if (nextCount < TOTAL_CHARS) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [charMs, startDelay, reducedMotion]);

  const typingFinished = globalChars >= TOTAL_CHARS;

  const lines = texts.map((text, index) => {
    const start = texts
      .slice(0, index)
      .reduce((sum, item) => sum + item.length, 0);
    const end = start + text.length;

    const localCount = Math.max(0, Math.min(text.length, globalChars - start));
    const isActiveLine =
      started && !typingFinished && globalChars >= start && globalChars < end;

    return {
      typed: text.slice(0, localCount),
      ghost: text.slice(localCount),
      showCursor: isActiveLine,
    };
  });


  return { lines, typingFinished, reducedMotion };
}

function useCountUpExpo(target, shouldStart, duration = 2000, delayMs = 0) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion || !shouldStart) return undefined;

    let rafId;
    const timer = setTimeout(() => {
      const startTime = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        // Freio exponencial (easeOutExpo) sincronizado com a entrada do bloco
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.round(eased * target));

        if (progress < 1) {
          rafId = requestAnimationFrame(animate);
        }
      };

      rafId = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, shouldStart, duration, delayMs, reducedMotion]);

  return count;
}

function TypedText({ line }) {
  return (
    <>
      <span>{line.typed}</span>
      {line.showCursor && (
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: 'max(1.5px, 0.12vw)',
            height: '0.88em',
            backgroundColor: '#000000',
            marginLeft: '0.04em',
            verticalAlign: '-0.08em',
          }}
        />
      )}
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>
        {line.ghost}
      </span>
    </>
  );
}

function getMetricRevealStyle(visible, reducedMotion, delayMs) {
  if (reducedMotion) return { animation: 'none' };
  return {
    animation: 'none', // Impede conflito com qualquer @keyframes no Hero.css
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(16px)',
    transition: visible
      ? `opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`
      : 'none',
  };
}

export default function Hero() {
  const heroRef = useRef(null);
  const glowGradRef = useRef(null);
  const glowRectRef = useRef(null);

  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 1030,
  }));

  const {
    lines: [greetingLine, nameLine, subtitleLine],
    typingFinished,
    reducedMotion,
  } = useFluidTypewriter(TYPING_TEXTS, TYPING_CHAR_MS);

  // Disparam só após 100% da digitação, no exato mesmo delay de cada bloco da cascata
  const capitalCount = useCountUpExpo(30, typingFinished, 2000, 0);
  const hoursCount = useCountUpExpo(10, typingFinished, 2000, CASCADE_STEP_MS);
  const projectsCount = useCountUpExpo(
    33,
    typingFinished,
    2000,
    CASCADE_STEP_MS * 2
  );

  useEffect(() => {
    const element = heroRef.current;
    if (!element) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setSize({ width, height });
      }
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current || !glowGradRef.current || !glowRectRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    glowGradRef.current.setAttribute('cx', String(e.clientX - rect.left));
    glowGradRef.current.setAttribute('cy', String(e.clientY - rect.top));
    glowRectRef.current.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    if (glowRectRef.current) {
      glowRectRef.current.style.opacity = '0';
    }
  };

  const currentDiagonal = Math.hypot(size.width, size.height);
  const hexHeight = currentDiagonal * HEX_PROPORTION;
  const strokeScale = currentDiagonal / REF_DIAGONAL;

  const q = hexHeight / 4;
  const m = Math.sqrt(3) * q;
  const tileW = 2 * m;
  const tileH = 6 * q;

  const patternX = size.width / 2 - tileW / 2;
  const patternY = size.height / 2 - tileH / 2;

  const hexPath = [
    `M ${m} 0 L ${m} ${q}`,
    `M 0 ${2 * q} L ${m} ${q} L ${tileW} ${2 * q}`,
    `M 0 ${2 * q} L 0 ${4 * q}`,
    `M ${tileW} ${2 * q} L ${tileW} ${4 * q}`,
    `M 0 ${4 * q} L ${m} ${5 * q} L ${tileW} ${4 * q}`,
    `M ${m} ${5 * q} L ${m} ${tileH}`,
  ].join(' ');

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-label="Apresentação Setor Wave 1200"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Camada 1: Malha Hexagonal 100% responsiva + Lanterna sutil sob o cursor */}
      <svg
        className="hero-pattern"
        viewBox={`0 0 ${size.width} ${size.height}`}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="wave-hex-pattern"
            x={patternX}
            y={patternY}
            width={tileW}
            height={tileH}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={hexPath}
              fill="none"
              stroke="#000000"
              strokeOpacity={HEX_BASE_OPACITY}
              strokeWidth={strokeScale}
            />
          </pattern>

          <pattern
            id="wave-hex-pattern-glow"
            x={patternX}
            y={patternY}
            width={tileW}
            height={tileH}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={hexPath}
              fill="none"
              stroke="#000000"
              strokeOpacity={HEX_GLOW_OPACITY}
              strokeWidth={strokeScale * 1.08}
            />
          </pattern>

          <radialGradient
            id="wave-cursor-glow"
            ref={glowGradRef}
            gradientUnits="userSpaceOnUse"
            cx="-9999"
            cy="-9999"
            r={currentDiagonal * 0.15}
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <mask id="wave-cursor-mask">
            <rect
              width={size.width}
              height={size.height}
              fill="url(#wave-cursor-glow)"
            />
          </mask>
        </defs>

        <rect width={size.width} height={size.height} fill="url(#wave-hex-pattern)" />

        <rect
          ref={glowRectRef}
          width={size.width}
          height={size.height}
          fill="url(#wave-hex-pattern-glow)"
          mask="url(#wave-cursor-mask)"
          style={{ opacity: 0, transition: 'opacity 0.45s ease' }}
        />
      </svg>

      {/* Camada 2: Degradê proporcional nas 4 bordas */}
      <div className="hero-fade" aria-hidden="true" />

      {/* Camada 3: Conteúdo e Imagem da Hero */}
      <div className="hero-content">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="Olá, Eu sou o Vinícius TESTE">
            <span className="hero-greeting">
              <TypedText line={greetingLine} />
            </span>
            <span className="hero-name">
              <TypedText line={nameLine} />
            </span>
          </h1>

          <p
            className="hero-subtitle"
            aria-label="Arquiteto de Fluxos Tech-Native. Transformando processos manuais em operações inteligentes."
          >
            <TypedText line={subtitleLine} />
          </p>

          {/* Grid de Indicadores: cascata + Count-Up simultâneos após 100% da digitação */}
          <div className="hero-metrics" aria-hidden={!typingFinished}>
            <div
              className="hero-metric hero-metric--first"
              style={getMetricRevealStyle(typingFinished, reducedMotion, 0)}
            >
              <p
                className="metric-headline"
                translate="no"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                <span className="m-35">R$ </span>
                <span className="m-54">{capitalCount}</span>
                <span className="m-40">M</span>
                <span className="m-35">+</span>
              </p>
              <p className="metric-caption">
                em capital liberado e economia direta
              </p>
            </div>

            <div
              className="hero-metric hero-metric--second"
              style={getMetricRevealStyle(
                typingFinished,
                reducedMotion,
                CASCADE_STEP_MS
              )}
            >
              <p
                className="metric-headline"
                translate="no"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                <span className="m-54">{hoursCount}</span>
                <span className="m-40">k</span>
                <span className="m-35"> h/ano</span>
              </p>
              <p className="metric-caption">
                devolvidas ao time com RPA e B.I
              </p>
            </div>

            <div
              className="hero-metric hero-metric--third"
              style={getMetricRevealStyle(
                typingFinished,
                reducedMotion,
                CASCADE_STEP_MS * 2
              )}
            >
              <p
                className="metric-headline"
                translate="no"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                <span className="m-54">{projectsCount}</span>
                <span className="m-35">+</span>
              </p>
              <p className="metric-caption">
                projetos de software, RPA e BI entregues
              </p>
            </div>
          </div>
        </div>

        <img
          src={HERO_IMAGE_SRC}
          alt="Destaque Setor Wave 1200"
          className="hero-figure"
        />
      </div>
    </section>
  );
}

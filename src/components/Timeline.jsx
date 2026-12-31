import { useEffect, useRef, useState } from 'react';
import './Timeline.css';

const TIMELINE_PHASES = [
  {
    id: 'o-comeco',
    title: 'O Começo',
    startDate: 'Dez/2021',
    endDate: 'Jul/2022',
    barStartCol: 1,
    barEndCol: 3, // Colunas 1 e 2 (1ª grande parte)
    items: [
      'Entrada como Ajudante Interno, vivendo a operação na prática.',
      'Início dos estudos em Excel e Power BI focados nas dores do dia a dia.',
    ],
  },
  {
    id: 'crescimento',
    title: 'Crescimento',
    startDate: 'Ago/2022',
    endDate: 'Out/2023',
    barStartCol: 3,
    barEndCol: 5, // Colunas 3 e 4 (2ª grande parte)
    items: [
      'Promoção para Assistente Administrativo.',
      'Consolidação técnica em indicadores, relatórios e rotinas administrativas.',
      'Apoio direto à liderança na organização de processos do setor.',
      'Condução de reuniões com o time e delegação diária de tarefas.',
    ],
  },
  {
    id: 'a-virada',
    title: 'A Virada',
    startDate: 'Nov/2023',
    endDate: 'Dez/2023',
    barStartCol: 5,
    barEndCol: 9, // Da 1ª linha da 3ª parte até a última linha da 4ª parte
    items: [
      'Promoção a Analista de Planejamento.',
      'Domínio em comunicação, diagnóstico e mapeamento de processos.',
      'Participação em projetos e entregas de abrangência nacional.',
      'Foco de eficiência de ponta a ponta integrando BI, RPA e IA.',
      'Aprofundamento em Dados e Software.',
    ],
  },
  {
    id: 'alavancando',
    title: 'Alavancando',
    startDate: 'Jan/2024',
    endDate: 'Atual',
    barStartCol: 7,
    barEndCol: 9, // Colunas 7 e 8 (4ª grande parte)
    items: [
      'Início na faculdade de Engenharia de Dados.',
      'Aprofundamento em processamento e arquitetura de Big Data.',
      'Treinamento e fundamentação de modelos de IA com dados de negócio.',
      'Arquitetura de IA aplicada à operação.',
      'Projetos de orquestração multiagêntica.',
    ],
  },
];

const MAJOR_LINES_PERCENT = [0, 25, 50, 75, 100];
const MINOR_LINES_PERCENT = [12.5, 37.5, 62.5, 87.5];

export default function Timeline() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className={`timeline-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="timeline-heading"
    >
      <div className="timeline-container">
        {/* Topo esquerdo + linha fina contínua #808080 */}
        <header className="timeline-header">
          <h2 id="timeline-heading" className="timeline-title">
            Timeline
          </h2>
          <div className="timeline-top-rule" aria-hidden="true" />
        </header>

        {/* Área rolável no mobile preservando a geometria Gantt de 8 sub-partes */}
        <div className="timeline-scroll-wrapper">
          <div className="timeline-board">
            {/* 5 linhas pontilhadas grandes (100% da altura útil da grade) */}
            <div className="timeline-major-guides" aria-hidden="true">
              {MAJOR_LINES_PERCENT.map((pos) => (
                <span
                  key={pos}
                  className="timeline-guide timeline-guide--major"
                  style={{ left: `${pos}%` }}
                />
              ))}
            </div>

            {/* Faixa Superior (~60%): linhas pontilhadas menores + cascata + datas */}
            <div className="timeline-upper">
              {/* 4 linhas pontilhadas menores dividindo cada grande parte ao meio */}
              <div className="timeline-minor-guides" aria-hidden="true">
                {MINOR_LINES_PERCENT.map((pos) => (
                  <span
                    key={pos}
                    className="timeline-guide timeline-guide--minor"
                    style={{ left: `${pos}%` }}
                  />
                ))}
              </div>

              {/* 4 retângulos #212121 progredindo em cascata */}
              <div className="timeline-bars-grid">
                {TIMELINE_PHASES.map((phase, index) => (
                  <div
                    key={phase.id}
                    className="timeline-bar"
                    style={{
                      gridColumn: `${phase.barStartCol} / ${phase.barEndCol}`,
                      gridRow: index + 1,
                      '--bar-index': index,
                    }}
                  >
                    <span className="timeline-bar-label">{phase.title}</span>
                  </div>
                ))}
              </div>

              {/* 8 sub-espaços alinhados ao fim das linhas menores com Mês/Ano */}
              <div className="timeline-dates-grid">
                {TIMELINE_PHASES.flatMap((phase) => [
                  <span key={`${phase.id}-start`} className="timeline-date">
                    {phase.startDate}
                  </span>,
                  <span key={`${phase.id}-end`} className="timeline-date">
                    {phase.endDate}
                  </span>,
                ])}
              </div>
            </div>

            {/* Faixa Inferior (~40%): listas pontilhadas por grande parte */}
            <div className="timeline-lower">
              {TIMELINE_PHASES.map((phase) => (
                <div key={`${phase.id}-details`} className="timeline-details-col">
                  <ul
                    className="timeline-list"
                    aria-label={`Entregas da fase ${phase.title} (${phase.startDate} a ${phase.endDate})`}
                  >
                    {phase.items.map((text) => (
                      <li key={text} className="timeline-list-item">
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

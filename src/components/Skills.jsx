import { useState, useRef, useEffect } from 'react';
import './Skills.css';

const ITEMS_PER_PAGE = 8;

const CATEGORIES = ['All', 'Dados & BI', 'Automação', 'Dev & UI', 'Formação'];

const SKILLS_DATA = [
  { id: 'python', name: 'Python', category: 'Dados & BI', iconFile: 'python.svg' },
  { id: 'power-bi', name: 'Power BI', category: 'Dados & BI', iconFile: 'power-bi.svg' },
  { id: 'power-automate', name: 'Power Automate', category: 'Automação', iconFile: 'power-automate.svg' },
  { id: 'excel', name: 'Excel', category: 'Dados & BI', iconFile: 'excel.svg' },
  { id: 'sql', name: 'SQL', category: 'Dados & BI', iconFile: 'sql.svg' },
  { id: 'js', name: 'JavaScript', category: 'Dev & UI', iconFile: 'js.svg' },
  { id: 'ts', name: 'TypeScript', category: 'Dev & UI', iconFile: 'ts.svg' },
  { id: 'rpa', name: 'RPA', category: 'Automação', iconFile: 'rpa.svg' },
  { id: 'css', name: 'CSS', category: 'Dev & UI', iconFile: 'css.svg' },
  { id: 'html', name: 'HTML', category: 'Dev & UI', iconFile: 'html.svg' },
  { id: 'node', name: 'Node.js', category: 'Dev & UI', iconFile: 'node.svg' },
  { id: 'figma', name: 'Figma', category: 'Dev & UI', iconFile: 'figma.svg' },
  { id: 'docker', name: 'Docker', category: 'Dev & UI', iconFile: 'docker.svg' },
  {
    id: 'unicv-eng-dados',
    name: 'Bacharelado em Engenharia de Dados · UNICV',
    category: 'Formação',
    iconFile: 'faculdade.svg',
  },
  {
    id: 'databricks-de',
    name: 'Data Engineer Learning Plan · Databricks',
    category: 'Formação',
    iconFile: 'databricks.svg',
  },
  {
    id: 'databricks-da',
    name: 'Data Analyst Learning Plan · Databricks',
    category: 'Formação',
    iconFile: 'databricks.svg',
  },
  {
    id: 'fiap-leadership',
    name: 'Leadership Communication · FIAP',
    category: 'Formação',
    iconFile: 'fiap.svg',
  },
  {
    id: 'fiap-financas',
    name: 'Gestão Financeira de Empresas · FIAP',
    category: 'Formação',
    iconFile: 'fiap.svg',
  },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filterRef = useRef(null);

  useEffect(() => {
    if (!isDropdownOpen) return undefined;

    const handlePointerDown = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  const filteredItems =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === selectedCategory);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages - 1);
  const visibleItems = filteredItems.slice(
    safePage * ITEMS_PER_PAGE,
    (safePage + 1) * ITEMS_PER_PAGE,
  );

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(0);
    setIsDropdownOpen(false);
  };

  return (
    <section id="conhecimentos" className="skills-section" aria-labelledby="skills-heading">
      <div className="skills-container">
        <header className="skills-header">
          <h2 id="skills-heading" className="skills-title">
            Conhecimentos
          </h2>

          <div ref={filterRef} className="skills-filter-wrapper">
            <button
              type="button"
              className="skills-filter-trigger"
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              onClick={() => setIsDropdownOpen((prev) => !prev)}
            >
              <span className="skills-filter-label">Filter</span>
              <span className="skills-filter-value">
                <span>{selectedCategory}</span>
                <svg
                  className={`skills-filter-chevron ${isDropdownOpen ? 'is-open' : ''}`}
                  viewBox="0 0 12 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="#000000"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            {isDropdownOpen && (
              <ul className="skills-filter-menu" role="listbox" aria-label="Filtrar conhecimentos">
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <li key={category} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        className={`skills-filter-option ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => handleSelectCategory(category)}
                      >
                        <span>{category}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </header>

        <div
          key={`${selectedCategory}-${safePage}`}
          className="skills-grid"
          aria-live="polite"
        >
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="skill-card"
              style={{ '--card-idx': idx }}
            >
              <div className="skill-card-center">
                <span className="skill-card-icon">
                  <img
                    src={`${import.meta.env.BASE_URL}icons/${item.iconFile}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </span>
                <h3 className="skill-card-name">{item.name}</h3>
              </div>

              <span className="skill-card-tag">{item.category}</span>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="skills-pagination" aria-label="Paginação de conhecimentos">
            <button
              type="button"
              className="skills-page-btn"
              disabled={safePage === 0}
              onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
              aria-label="Página anterior"
            >
              ←
            </button>

            <span className="skills-page-indicator">
              {String(safePage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
            </span>

            <button
              type="button"
              className="skills-page-btn"
              disabled={safePage === totalPages - 1}
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))
              }
              aria-label="Próxima página"
            >
              →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

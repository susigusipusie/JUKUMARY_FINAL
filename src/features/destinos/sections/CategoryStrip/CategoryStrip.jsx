import { categories } from '../../data/categories';
import styles from './CategoryStrip.module.css';

const ICONS = {
  playas: (
    <path d="M12 21V8M12 10 5 5m7 5 7-5M7 21h10M8 14l-3 3m11-3 3 3M12 3v2" />
  ),
  naturaleza: (
    <>
      <path d="m2 20 7-13 4 7 3-5 6 11H2Z" />
      <path d="m7 11 2 2 2-2" />
    </>
  ),
  ciudades: (
    <path d="M3 21V8l6-4v17M9 21V3h7v18M16 10h5v11M6 11h.01M6 15h.01M12 7h.01M12 11h.01M12 15h.01M19 14h.01M19 17h.01M2 21h20" />
  ),
  aventura: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
    </>
  ),
  cultura: (
    <path d="M3 8h18l-1-4H4L3 8ZM5 8v12h14V8M9 20v-7h6v7M8 11h.01M16 11h.01" />
  ),
};

export const CategoryStrip = ({ active, onSelect }) => {
  const handleSelect = (categoryId) => {
    onSelect(active === categoryId ? null : categoryId);
  };

  return (
    <div className={styles.wrap}>
      <div className="container">
        <nav className={styles.categories} aria-label="Categorías de destinos">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`${styles.category} ${
                active === category.id ? styles.categoryActive : ''
              }`}
              aria-pressed={active === category.id}
              onClick={() => handleSelect(category.id)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {ICONS[category.id]}
              </svg>
              {category.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

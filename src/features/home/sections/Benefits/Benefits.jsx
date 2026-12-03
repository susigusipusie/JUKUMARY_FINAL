import { benefits } from '../../data/benefits';
import styles from './Benefits.module.css';

const ICONS = {
  plane: (
    <>
      <path d="M5 27 20 19 34 5c2-2 5-1 5 2l-2 12-13 13-8-2-8 7-3-3 7-7-7-1Z" />
      <path d="m18 20 10 10" />
    </>
  ),
  shield: (
    <>
      <path d="M24 4 39 10v11c0 10-6 17-15 22C15 38 9 31 9 21V10l15-6Z" />
      <path d="m17 23 5 5 10-11" />
    </>
  ),
  bag: (
    <>
      <rect x="8" y="13" width="32" height="29" rx="3" />
      <path d="M17 13V8a7 7 0 0 1 14 0v5M17 23v5m14-5v5" />
    </>
  ),
};

export const Benefits = () => {
  return (
    <section className={styles.benefits} id="nosotros">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <div className="eyebrow">Viaja diferente</div>
          <h2 className={styles.introTitle}>Tu viaje, diseñado alrededor de ti.</h2>
          <p className={styles.introText}>
            Porque cada viajero es único, te ofrecemos beneficios que hacen la diferencia.
          </p>
        </div>

        <div className={styles.list}>
          {benefits.map((benefit) => (
            <article key={benefit.id} className={styles.benefit}>
              <svg
                className={styles.icon}
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {ICONS[benefit.icon]}
              </svg>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

import { values } from '../../data/values';
import styles from './Values.module.css';

const ICONS = {
  commitment: (
    <>
      <path d="M5 19 14 10l8 5 5-2 7 4 8 9-5 5-6-4-7 7-5-1-7-7-7-7Z" />
      <path d="m14 10 7 7m-11 8 7 7m5-17 8 8m-5 13 7-7m-2-12 6 6" />
    </>
  ),
  experience: (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="m31 14-5 12-12 8 5-13 12-7Z" />
    </>
  ),
  trust: (
    <>
      <path d="M24 4 41 11v12c0 11-7 18-17 22C14 41 7 34 7 23V11l17-7Z" />
      <path d="m16 24 6 6 11-12" />
    </>
  ),
};

export const Values = () => {
  return (
    <section className={styles.values} id="valores">
      <div className="container">
        <div className="section-mark" />
        <h2 className={styles.title}>Nuestros valores</h2>
        <p className={styles.subheading}>Los principios que nos guían en cada viaje</p>

        <div className={styles.grid}>
          {values.map((value) => (
            <article key={value.id} className={styles.value}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                {ICONS[value.icon]}
              </svg>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

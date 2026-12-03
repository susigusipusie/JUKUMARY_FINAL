import { Button } from '../../../../components/Button/Button';
import styles from './WhyUs.module.css';

const HIGHLIGHTS = [
  'Atención personalizada',
  'Destinos únicos y auténticos',
  'Acompañamiento en todo el proceso',
  'Pasión por el turismo',
];

export const WhyUs = () => {
  return (
    <section className={styles.why}>
      <div className={`container ${styles.grid}`}>
        <img
          className={styles.image}
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85"
          alt="Mar tropical de aguas turquesas y una isla"
        />

        <div className={styles.copy}>
          <div className="section-mark" />
          <h2 className={styles.title}>¿Por qué elegir Jukumari Travels?</h2>
          <p className={styles.lead}>
            Porque no solo organizamos viajes, creamos experiencias inolvidables.
          </p>

          <ul className={styles.checkList}>
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <Button href="#contacto" variant="outlineBlue">
            Planea tu viaje <span>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { destinations } from '../../data/destinations';
import styles from './Destinations.module.css';

export const Destinations = () => {
  return (
    <section className={styles.destinations} id="destinos">
      <div className="container">
        <SectionHeading
          title="El mundo tiene mucho por descubrir."
          subtitle="Encuentra ese destino que siempre has querido conocer."
        />

        <div className={styles.grid}>
          {destinations.map((destination) => (
            <article key={destination.id} className={styles.card}>
              <img src={destination.image} alt={destination.alt} />
              <div className={styles.info}>
                <h3>{destination.name}</h3>
                <p>{destination.location}</p>
                <a href="#contacto">
                  Descubrir destino <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

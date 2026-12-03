import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import styles from './DestinationsGrid.module.css';

export const DestinationsGrid = ({ destinos, filtered = false }) => {
  return (
    <section className={styles.destinations} id="destinos">
      <div className="container">
        <SectionHeading
          title="Nuestros destinos destacados"
          subtitle="Experiencias únicas en los lugares más increíbles."
        />

        <div className={`${styles.grid} ${filtered ? styles.gridFiltered : ''}`}>
          {destinos.map((destination) => (
            <article key={destination.id} className={styles.card}>
              <img src={destination.image} alt={destination.alt} />
              <div className={styles.info}>
                <span className={styles.tag}>{destination.tag}</span>
                <h3>{destination.name}</h3>
                <p className={styles.location}>{destination.location}</p>
                <p className={styles.description}>{destination.description}</p>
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

import styles from './Location.module.css';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Cra.+7+%23123-45,+Bogota,+Colombia';

export const Location = () => {
  return (
    <section className={styles.location}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <div className={styles.line} />
          <h2 className={styles.title}>También puedes visitarnos</h2>
          <p className={styles.text}>
            Nuestra oficina está ubicada en el corazón de Bogotá. Será un gusto recibirte y
            planear juntos tu próximo viaje.
          </p>
          <a
            className={styles.mapLink}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
            </svg>
            Ver en Google Maps <span>→</span>
          </a>
        </div>

        <div className={styles.mapVisual}>
          <div className={styles.pinCard}>
            <strong>Jukumari Travels</strong>
            <span>Cra. 7 #123-45, Bogotá</span>
            <span className={styles.pinAction}>Cómo llegar ↗</span>
          </div>
          <iframe
            title="Mapa de ubicación de Jukumari Travels en Bogotá"
            loading="lazy"
            src="https://maps.google.com/maps?q=Bogota%2C%20Colombia&t=&z=14&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>
    </section>
  );
};

import styles from './ContactoHero.module.css';

export const ContactoHero = () => {
  return (
    <header className={styles.hero} id="inicio">
      <div className={`container ${styles.content}`}>
        <div className="eyebrow">Contáctanos</div>
        <h1 className={styles.title}>
          Estamos aquí
          <br />
          para ayudarte
        </h1>
        <p className={styles.copy}>
          Cuéntanos cómo imaginas tu próximo viaje. En Jukumari Travels estaremos encantados de
          asesorarte y hacer realidad tus planes.
        </p>
      </div>
    </header>
  );
};

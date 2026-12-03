import { Button } from '../../../../components/Button/Button';
import styles from './CtaBanner.module.css';

export const CtaBanner = () => {
  return (
    <section className={styles.banner} id="contacto">
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>¿Listo para tu próxima aventura?</h2>
          <p className={styles.text}>Descubre el mundo con Jukumari Travels.</p>
          <Button to="/destinos" variant="light" className={styles.action}>
            Explorar destinos <span>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

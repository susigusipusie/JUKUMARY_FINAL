import { Button } from '../../../../components/Button/Button';
import styles from './InspirationCta.module.css';

const WHATSAPP_URL = 'https://wa.me/573001234567';

export const InspirationCta = () => {
  return (
    <section className={styles.inspiration} id="contacto">
      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.title}>
            Un destino nuevo.
            <br />
            Una historia por vivir.
          </h2>
          <p className={styles.text}>Cuéntanos cómo imaginas tu próximo viaje.</p>
          <Button
            href={WHATSAPP_URL}
            variant="light"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.action}
          >
            Hablemos de tu viaje <span>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

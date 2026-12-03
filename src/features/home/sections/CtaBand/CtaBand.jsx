import { Button } from '../../../../components/Button/Button';
import styles from './CtaBand.module.css';

const WHATSAPP_URL = 'https://wa.me/573001234567';

export const CtaBand = () => {
  return (
    <section className={styles.ctaBand} id="contacto">
      <div className="container">
        <h2 className={styles.title}>Un destino nuevo. Una historia por vivir.</h2>
        <p className={styles.text}>
          Cuéntanos cómo imaginas tu próximo viaje. Nosotros te ayudamos a hacerlo realidad.
        </p>
        <Button href={WHATSAPP_URL} variant="light" target="_blank" rel="noopener noreferrer">
          Hablemos de tu viaje <span>→</span>
        </Button>
      </div>
    </section>
  );
};

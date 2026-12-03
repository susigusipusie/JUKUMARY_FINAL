import { Button } from '../../../../components/Button/Button';
import styles from './CtaBand.module.css';

const WHATSAPP_URL = 'https://wa.me/573001234567';

export const CtaBand = () => {
  return (
    <section className={styles.ctaBand} id="contacto">
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>Un equipo que viaja contigo</h2>
          <p className={styles.text}>
            Estamos listos para ayudarte a planear tu próxima aventura.
          </p>
        </div>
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
    </section>
  );
};

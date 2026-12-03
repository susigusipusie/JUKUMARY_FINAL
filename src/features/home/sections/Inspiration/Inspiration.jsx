import { Button } from '../../../../components/Button/Button';
import styles from './Inspiration.module.css';

export const Inspiration = () => {
  return (
    <section className={styles.inspiration}>
      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.title}>
            No se trata solamente de llegar a un destino.
            <br />
            <em>Se trata de todo lo que vives en el camino.</em>
          </h2>
          <Button href="#contacto" variant="light">
            Contáctanos <span>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

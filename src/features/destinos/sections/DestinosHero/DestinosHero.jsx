import { Button } from '../../../../components/Button/Button';
import styles from './DestinosHero.module.css';

export const DestinosHero = () => {
  return (
    <header className={styles.hero} id="inicio">
      <div className="container">
        <div className={styles.content}>
          <div className="eyebrow">Explora nuestros destinos</div>

          <h1 className={styles.title}>
            Descubre el mundo
            <br />
            con Jukumari Travels
          </h1>

          <p className={styles.copy}>
            Desde playas paradisíacas hasta ciudades llenas de historia, encontrarás el
            destino perfecto para tu próxima aventura.
          </p>

          <Button href="#destinos" variant="light" className={styles.action}>
            Explorar todos los destinos <span>→</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

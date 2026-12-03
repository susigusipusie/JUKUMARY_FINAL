import { Button } from '../../../../components/Button/Button';
import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <header className={styles.hero} id="inicio">
      <div className="container">
        <div className={styles.content}>
          <div className="eyebrow">Descubre el mundo con Jukumari</div>

          <h1 className={styles.title}>
            Hay viajes que
            <br />
            se convierten en
            <br />
            <em>historias para toda la vida.</em>
          </h1>

          <p className={styles.copy}>
            Descubre destinos increíbles y vive experiencias diseñadas a tu medida. Nosotros nos
            encargamos de los detalles, tú disfruta el viaje.
          </p>

          <div className={styles.actions}>
            <Button href="#destinos">
              Explorar destinos <span>→</span>
            </Button>
            <Button href="#contacto" variant="outline">
              Planear mi viaje
            </Button>
          </div>

          <a className={styles.scrollCue} href="#destinos" aria-label="Desplazarse hacia abajo">
            ↓
          </a>
        </div>
      </div>
    </header>
  );
};

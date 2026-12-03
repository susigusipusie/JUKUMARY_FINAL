import { Button } from '../../../../components/Button/Button';
import styles from './Story.module.css';

export const Story = () => {
  return (
    <section className={styles.story}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <div className="section-mark" />
          <h2 className={styles.title}>Nuestra historia</h2>
          <p>
            En Jukumari Travels creemos que viajar es mucho más que conocer un lugar, es vivir
            experiencias que transforman.
          </p>
          <p>
            Desde nuestros inicios, nos hemos dedicado a crear experiencias turísticas únicas,
            ofreciendo un servicio personalizado, confiable y con el respaldo de un equipo
            apasionado por el turismo.
          </p>
          <Button href="#valores" className={styles.action}>
            Conoce más sobre nosotros <span>→</span>
          </Button>
        </div>

        <img
          className={styles.image}
          src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85"
          alt="Viajera contemplando una ciudad costera"
        />
      </div>
    </section>
  );
};

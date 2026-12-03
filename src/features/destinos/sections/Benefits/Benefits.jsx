import { Button } from '../../../../components/Button/Button';
import styles from './Benefits.module.css';

const ICONS = {
  star: (
    <>
      <path d="m24 4 6 12 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2 6-12Z" />
      <path d="m18 24 4 4 8-9" />
    </>
  ),
  headphones: (
    <>
      <path d="M8 26v-5a16 16 0 0 1 32 0v5M8 25H5v10h8V25H8Zm32 0h3v10h-8V25h5ZM37 37c-2 4-7 6-13 6" />
    </>
  ),
  shield: (
    <>
      <path d="m24 4 17 7v12c0 11-7 18-17 22C14 41 7 34 7 23V11l17-7Z" />
      <path d="m16 24 6 6 11-12" />
    </>
  ),
};

const BENEFITS = [
  {
    id: 'personalizadas',
    icon: 'star',
    title: (
      <>
        Experiencias
        <br />
        personalizadas
      </>
    ),
    description: 'Viajes diseñados a tu medida.',
  },
  {
    id: 'acompanamiento',
    icon: 'headphones',
    title: (
      <>
        Acompañamiento
        <br />
        cercano
      </>
    ),
    description: 'Asesoría antes y durante tu viaje.',
  },
  {
    id: 'tranquilidad',
    icon: 'shield',
    title: 'Viaja con tranquilidad',
    description: 'Tu seguridad es nuestra prioridad.',
  },
];

export const Benefits = () => {
  return (
    <section className={styles.benefits} id="nosotros">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <div className="eyebrow">Viaja con confianza</div>
          <h2 className={styles.introTitle}>
            ¿Por qué viajar
            <br />
            con Jukumari Travels?
          </h2>
          <p className={styles.introText}>
            Nos encargamos de cada detalle para que tu solo te preocupes por disfrutar.
          </p>
          <Button to="/nosotros" className={styles.introAction}>
            Conoce más sobre nosotros <span>→</span>
          </Button>
        </div>

        <div className={styles.list}>
          {BENEFITS.map((benefit) => (
            <article key={benefit.id} className={styles.benefit}>
              <svg
                className={styles.icon}
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {ICONS[benefit.icon]}
              </svg>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

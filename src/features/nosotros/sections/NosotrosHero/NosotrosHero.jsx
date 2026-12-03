import styles from './NosotrosHero.module.css';

export const NosotrosHero = () => {
  return (
    <header className={styles.hero} id="inicio">
      <div className={`container ${styles.content}`}>
        <div className="eyebrow">Sobre Jukumari Travels</div>
        <h1 className={styles.title}>Nosotros</h1>
        <p className={styles.copy}>
          Una agencia de viajes apasionada por descubrir
          <br className={styles.desktopBreak} /> el mundo y compartirlo contigo.
        </p>
      </div>
    </header>
  );
};

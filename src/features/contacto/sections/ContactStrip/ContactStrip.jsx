import { contactItems } from '../../data/contactItems';
import styles from './ContactStrip.module.css';

const ICONS = {
  phone: (
    <path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7 9.1a16 16 0 0 0 6 6l1.7-1.7a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.6 2.2Z" />
  ),
  mail: (
    <>
      <path d="M3 5h18v14H3z" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

export const ContactStrip = () => {
  return (
    <section className={styles.strip} aria-label="Información de contacto">
      <div className={`container ${styles.inner}`}>
        {contactItems.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.icon}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {ICONS[item.icon]}
              </svg>
            </div>
            <div>
              <strong>{item.label}</strong>
              {item.href ? (
                <a href={item.href}>{item.value}</a>
              ) : (
                <span>{item.value}</span>
              )}
              <small>{item.small}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

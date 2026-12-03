import { useState } from 'react';
import styles from './ContactForm.module.css';

const DEFAULT_NOTE =
  'Al enviar este formulario podremos contactarte para atender tu solicitud.';

const INTEREST_OPTIONS = [
  'Viaje familiar',
  'Viaje en pareja',
  'Viaje de aventura',
  'Viaje cultural',
  'Viaje de negocios',
];

export const ContactForm = () => {
  const [note, setNote] = useState(DEFAULT_NOTE);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.target.reset();
    setNote('¡Gracias por escribirnos! Te contactaremos pronto para planear tu viaje.');
  };

  return (
    <section className={styles.main} id="formulario">
      <div className={`container ${styles.grid}`}>
        <div className={styles.photo}>
          <img
            src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=90"
            alt="Playa tropical de arena blanca y mar turquesa"
          />
          <div className={styles.photoSign}>
            Próximo destino <span>→</span>
          </div>
        </div>

        <div className={styles.formContent}>
          <div className={styles.line} />
          <h2 className={styles.title}>Envíanos un mensaje</h2>
          <p className={styles.lead}>
            Completa el formulario y cuéntanos qué tipo de viaje deseas...
            <br />
            Nosotros nos encargamos del resto.
          </p>

          <form onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <input
                  type="text"
                  name="nombre"
                  placeholder="Nombre completo *"
                  aria-label="Nombre completo"
                  required
                />
              </div>
              <div className={styles.field}>
                <input
                  type="email"
                  name="correo"
                  placeholder="Correo electrónico *"
                  aria-label="Correo electrónico"
                  required
                />
              </div>
              <div className={styles.field}>
                <select name="tipo" aria-label="Tipo de interés" required defaultValue="">
                  <option value="">Tipo de interés</option>
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <input
                  type="text"
                  name="destino"
                  placeholder="Destino de interés (opcional)"
                  aria-label="Destino de interés"
                />
              </div>
              <div className={`${styles.field} ${styles.full}`}>
                <textarea
                  name="mensaje"
                  placeholder="Tu mensaje *"
                  aria-label="Tu mensaje"
                  required
                />
              </div>
            </div>

            <button className={styles.submit} type="submit">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m2 21 21-9L2 3l3 8 11 1-11 1-3 8Z" />
              </svg>
              Enviar mensaje
            </button>

            <p className={styles.note} id="form-note">
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

import { testimonials } from '../../data/testimonials';
import styles from './Testimonials.module.css';

export const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className="container">
        <div className={styles.center}>
          <div className="section-mark" />
          <h2 className={styles.title}>Historias que inspiran</h2>
          <p className={styles.subtitle}>Conoce las experiencias de nuestros viajeros</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className={styles.card}>
              <span className={styles.quote} aria-hidden="true">
                “
              </span>
              <blockquote>{testimonial.quote}</blockquote>
              <div className={styles.person}>
                <img src={testimonial.avatar} alt="" />
                <div>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

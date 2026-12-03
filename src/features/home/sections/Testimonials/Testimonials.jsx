import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { testimonials } from '../../data/testimonials';
import styles from './Testimonials.module.css';

export const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className="container">
        <SectionHeading
          title="Historias que merecen ser contadas."
          subtitle="Conoce las experiencias de quienes han viajado con nosotros."
        />

        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <p>{testimonial.quote}</p>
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

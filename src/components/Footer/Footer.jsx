import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Destinos', to: '/destinos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
];

const POPULAR_DESTINATIONS = ['San Andrés', 'Medellín', 'Cartagena', 'Eje Cafetero'];

const SOCIALS = [
  { label: 'Instagram', icon: 'ig' },
  { label: 'Facebook', icon: 'f' },
  { label: 'YouTube', icon: '▶' },
  { label: 'TikTok', icon: '♪' },
];

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <a className={styles.brand} href="#inicio" aria-label="Jukumari Travels, inicio">

              <img 
              className={styles.brandImage} src="/logo.png" alt="Jukumari Travels" />
            </a>
            <p>Descubre el mundo con nosotros. Viaja, explora y vive experiencias únicas.</p>
            <div className={styles.socials}>
              {SOCIALS.map((social) => (
                <a key={social.label} href="#inicio" aria-label={social.label}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3>Navegación</h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link to={link.to}>{link.label}</Link>
                  ) : (
                    <a href={link.href}>{link.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Destinos populares</h3>
            <ul>
              {POPULAR_DESTINATIONS.map((destination) => (
                <li key={destination}>{destination}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Contáctanos</h3>
            <ul>
              <li className={styles.contactLine}>☎ &nbsp;+57 (300) 123 4567</li>
              <li className={styles.contactLine}>✉ &nbsp;info@jukumaritravels.com</li>
              <li className={styles.contactLine}>⌖ &nbsp;Cra. 7 #123-45, Bogotá, Colombia</li>
            </ul>
          </div>
        </div>

        <div className={styles.copyright}>
          <span>© 2026 Jukumari Travels. Todos los derechos reservados.</span>
          <span>Política de privacidad &nbsp; | &nbsp; Términos y condiciones</span>
        </div>
      </div>
    </footer>
  );
};

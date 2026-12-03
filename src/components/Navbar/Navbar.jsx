import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../Button/Button';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Inicio', to: '/', route: true },
  { label: 'Destinos', to: '/destinos', route: true },
  { label: 'Nosotros', to: '/nosotros', route: true },
  { label: 'Contacto', to: '/contacto', route: true },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const renderLink = (link, className) => {
    if (link.route) {
      return (
        <NavLink
          key={link.label}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) => `${className} ${isActive ? styles.active : ''}`}
          onClick={closeMenu}
        >
          {link.label}
        </NavLink>
      );
    }

    return (
      <a key={link.label} href={link.href} className={className} onClick={closeMenu}>
        {link.label}
      </a>
    );
  };

  return (
    <nav
      className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
      aria-label="Navegación principal"
    >
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#inicio" aria-label="Jukumari Travels, inicio">

          <img className={styles.brandImage} src="/logo.png" alt="Jukumari Travels" />
        </a>

        <div className={styles.group}>
          <div className={styles.links}>
            {NAV_LINKS.map((link) => renderLink(link, styles.link))}
          </div>

          <Button href="#contacto" className={styles.cta}>
            Planea tu viaje <span>→</span>
          </Button>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.bars} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
      >
        {NAV_LINKS.map((link) => renderLink(link, styles.mobileLink))}
        <Button href="#contacto" className={styles.mobileCta} onClick={closeMenu}>
          Planea tu viaje <span>→</span>
        </Button>
      </div>
    </nav>
  );
};

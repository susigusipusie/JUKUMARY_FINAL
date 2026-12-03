import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export const Button = ({ href, to, variant = 'primary', className = '', children, ...props }) => {
  const classes = `${styles.btn} ${styles[variant]} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
};

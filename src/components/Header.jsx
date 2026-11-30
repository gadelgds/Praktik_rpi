import { BOOKING_ID, HOME_ID } from '../data/content.js';
import styles from './Header.module.css';

export default function Header({ items, active, onNavigate }) {
  return (
    <header className={styles.header}>
      <a
        className={styles.logo}
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          onNavigate(HOME_ID);
        }}
      >
        MODO
      </a>

      <nav className={styles.nav} aria-label="Основная навигация">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.link} ${active === item.id ? styles.linkActive : ''}`}
            aria-current={active === item.id ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={styles.book}
        onClick={() => onNavigate(BOOKING_ID)}
      >
        Записаться
      </button>
    </header>
  );
}

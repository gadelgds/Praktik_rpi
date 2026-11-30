import CircleArtwork from './CircleArtwork.jsx';
import styles from './Hero.module.css';

export default function Hero({ onCatalog }) {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Откройте больше</p>
        <h1 className={styles.title}>
          Всё нужное —
          <br />
          в одном месте
        </h1>
        <p className={styles.text}>
          Продуманный подход, ясная навигация и решения, которые помогают
          двигаться вперёд.
        </p>
        <button type="button" className={styles.cta} onClick={onCatalog}>
          Открыть каталог
        </button>
      </div>

      <CircleArtwork />
    </section>
  );
}

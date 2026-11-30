import { STEP_ITEMS } from '../data/content.js';
import styles from './Steps.module.css';

export default function Steps() {
  return (
    <section className={styles.steps} aria-label="Этапы работы">
      {STEP_ITEMS.map((step) => (
        <article className={styles.card} key={step.number}>
          <span className={styles.number}>{step.number}</span>
          <span className={styles.label}>{step.label}</span>
        </article>
      ))}
    </section>
  );
}

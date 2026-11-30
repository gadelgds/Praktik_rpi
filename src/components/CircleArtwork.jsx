import styles from './CircleArtwork.module.css';

export default function CircleArtwork() {
  return (
    <div className={styles.card} aria-hidden="true">
      <span className={styles.orangeCircle} />
      <span className={styles.goldCircle} />
      <span className={styles.brownCircle} />
    </div>
  );
}

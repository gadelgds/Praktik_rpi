import styles from './SectionStub.module.css';

export default function SectionStub({ content, onHome }) {
  if (!content) return null;

  return (
    <section className={styles.stub}>
      <span className={styles.eyebrow}>Раздел сайта</span>
      <h1 className={styles.title}>{content.title}</h1>
      <p className={styles.text}>{content.description}</p>
      <div className={styles.placeholders} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <button type="button" className={styles.button} onClick={onHome}>
        На главную
      </button>
    </section>
  );
}

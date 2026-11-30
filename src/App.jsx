import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Steps from './components/Steps.jsx';
import SectionStub from './components/SectionStub.jsx';
import FooterNote from './components/FooterNote.jsx';
import { HOME_ID, NAV_ITEMS, SECTION_CONTENT } from './data/content.js';
import styles from './App.module.css';

const isKnownSection = (id) => id === HOME_ID || Boolean(SECTION_CONTENT[id]);

const readHash = () => {
  const id = window.location.hash.slice(1);
  return isKnownSection(id) ? id : HOME_ID;
};

export default function App() {
  const [active, setActive] = useState(readHash);

  useEffect(() => {
    const syncWithHash = () => setActive(readHash());
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, []);

  const navigate = (id) => {
    window.location.hash = id === HOME_ID ? '' : id;
    setActive(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = active === HOME_ID;

  return (
    <div className={styles.page}>
      <div className="container">
        <Header items={NAV_ITEMS} active={active} onNavigate={navigate} />

        <main className={styles.main}>
          {isHome ? (
            <>
              <Hero onCatalog={() => navigate('menu')} />
              <Steps />
            </>
          ) : (
            <SectionStub
              content={SECTION_CONTENT[active]}
              onHome={() => navigate(HOME_ID)}
            />
          )}
        </main>

        <FooterNote />
      </div>
    </div>
  );
}

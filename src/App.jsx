import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Steps from './components/Steps.jsx';
import FooterNote from './components/FooterNote.jsx';
import { HOME_ID, NAV_ITEMS } from './data/content.js';
import styles from './App.module.css';

export default function App() {
  const [active, setActive] = useState(HOME_ID);

  const navigate = (id) => {
    setActive(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <Header items={NAV_ITEMS} active={active} onNavigate={navigate} />
        <main className={styles.main}>
          <Hero onCatalog={() => navigate('menu')} />
          <Steps />
        </main>
        <FooterNote />
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import '@fontsource/source-serif-4/latin-400.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-600.css';
import '@fontsource/noto-serif-sc/400.css';
import '@fontsource/noto-serif-tc/400.css';
import './index.css';
import heroImage from '../assets/radiology-room.png';

type Lang = 'cn' | 'zh' | 'en';
const langs: Lang[] = ['cn', 'zh', 'en'];
function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 15 15 3M3 3h12v12" stroke="currentColor" strokeWidth="1.5" /></svg>;
}
export default function App() {
  const [lang, setLang] = useState<Lang>('cn');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('siteLang');
      if (langs.includes(saved as Lang)) setLang(saved as Lang);
    } catch { /* Storage is optional. */ }
    setReady(true);
  }, []);
  const t = (cn: string, zh: string, en: string) => ({ cn, zh, en })[lang];
  useEffect(() => {
    document.documentElement.lang = { cn: 'zh-Hans', zh: 'zh-Hant', en: 'en' }[lang];
    try { if (ready) localStorage.setItem('siteLang', lang); } catch { /* Storage is optional. */ }
  }, [lang, ready]);

  return <>
    <a className="skip-link" href="#home">{t('跳至正文', '跳至正文', 'Skip to content')}</a>
    <header className="navbar">
      <a href="#home" className="wordmark" aria-label="Promontory home"><strong>PROMONTORY</strong><span>TECHNOLOGY LIMITED</span></a>
      <div className="nav-actions">
        <span className="nav-location">HONG KONG</span>
        <div className="languages" aria-label="Language">{langs.map(l => <button key={l} type="button" disabled={!ready} lang={{ cn: 'zh-Hans', zh: 'zh-Hant', en: 'en' }[l]} aria-label={{ cn: '简体中文', zh: '繁體中文', en: 'English' }[l]} aria-pressed={lang === l} onClick={() => setLang(l)}>{ { cn: '简', zh: '繁', en: 'EN' }[l]}</button>)}</div>
      </div>
    </header>
    <main>
      <section className="hero-section" id="home" aria-label="Radiology research">
        <div className="hero-card">
          <div className="hero-copy">
            <p className="micro">PROMONTORY TECHNOLOGY LIMITED</p>
            <h1>Radiology<br />Research</h1>
            <p className="hero-intro">{t('远峤科技，以医学影像算法为研究方向。', '遠嶠科技，以醫學影像演算法為研究方向。', 'Medical imaging algorithm research.')}</p>
            <a href="#contact" className="hero-next"><span>{t('联系我们', '聯繫我們', 'Contact us')}</span><Arrow /></a>
          </div>
          <figure className="hero-figure">
            <img src={heroImage} alt={t('放射影像设备概念配图', '放射影像設備概念配圖', 'Illustrative radiology scanner concept')} />
            <figcaption className="image-note">{t('概念配图 · 非公司设施', '概念配圖 · 非公司設施', 'Concept image · not our facility')}</figcaption>
          </figure>
        </div>
      </section>
      <section className="company-contact" id="contact" aria-label={t('公司与联系', '公司與聯繫', 'Company and contact')}>
        <div className="company-identity">
          <h2>{t('远峤科技', '遠嶠科技', 'Promontory')}</h2>
          <p>Promontory Technology Limited <span className="location">{t('香港', '香港', 'Hong Kong')}</span></p>
        </div>
        <div className="contact-details">
          <p className="micro">{t('联系', '聯繫', 'CONTACT')}</p>
          <a className="contact-email" href="mailto:info@yuanqiao.io">info@yuanqiao.io <Arrow /></a>
        </div>
      </section>
    </main>
    <footer className="footer"><span>© 2026 Promontory Technology Limited</span><a href="#home">{t('返回顶部', '返回頂部', 'Back to top')} ↑</a></footer>
  </>;
}

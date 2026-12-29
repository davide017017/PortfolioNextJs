import { FC, memo, useCallback, useEffect, useRef, useState } from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Certifications from '../components/Sections/Certifications';
import Contact from '../components/Sections/Contact';
import Footer from '../components/Sections/Footer';
import Hero from '../components/Sections/Hero';
import Portfolio from '../components/Sections/Portfolio';
import Skills from '../components/Sections/Skills';
import TabBar, { isTabId, TAB_PANEL_ID, tabButtonId, TabId } from '../components/TabBar';
import { homePageMeta, SectionId } from '../data/data';
import SoftSkills from './../components/Sections/SoftSkill';

const Home: FC = memo(() => {
  const { title, description } = homePageMeta;
  const [activeTab, setActiveTab] = useState<TabId>(SectionId.About);
  // Pannello scrollabile delle tab (la pagina non scrolla mai: vedi globalStyles.scss)
  const panelRef = useRef<HTMLDivElement>(null);

  // Ogni cambio tab riparte dall'inizio del pannello
  const resetPanelScroll = useCallback(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, []);

  // Click sulla tab: aggiorna stato + hash (replaceState non genera hashchange né scroll)
  const selectTab = useCallback(
    (tab: TabId) => {
      setActiveTab(tab);
      window.history.replaceState(null, '', `#${tab}`);
      resetPanelScroll();
    },
    [resetPanelScroll],
  );

  // Hash → tab: link interni (es. "Scrivimi" → #contact), deep link e back/forward
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!isTabId(hash)) return;
      setActiveTab(hash);
      // dopo il render del nuovo pannello
      requestAnimationFrame(resetPanelScroll);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [resetPanelScroll]);

  return (
    <Page description={description} title={title}>
      {/* App shell a schermo intero: Hero (~20vh) + area tab (resto).
          Mobile/tablet: TabBar orizzontale sopra il pannello. lg+: TabBar verticale a sinistra, pannello a destra. */}
      <div className="flex h-[100vh] flex-col overflow-hidden supports-[height:100dvh]:h-[100dvh]">
        <Hero />
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <TabBar activeTab={activeTab} setActiveTab={selectTab} />

          <main className="flex min-h-0 flex-1 flex-col">
            <div
              aria-labelledby={tabButtonId(activeTab)}
              className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain bg-ide-bg-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint-400/60"
              id={TAB_PANEL_ID}
              ref={panelRef}
              role="tabpanel"
              tabIndex={0}
            >
              {/* Contenuto che cresce: il Footer resta sempre in fondo al pannello.
                key={activeTab} rimonta il wrapper e riavvia il fade-in a ogni cambio tab. */}
              <div className="tab-content flex-1" key={activeTab}>
                {activeTab === SectionId.About && <About />}
                {activeTab === SectionId.Skills && (
                  <>
                    <Skills />
                    <SoftSkills />
                  </>
                )}
                {activeTab === SectionId.Portfolio && <Portfolio />}
                {activeTab === SectionId.Certifications && <Certifications />}
                {activeTab === SectionId.Contact && <Contact />}
              </div>

              <Footer />
            </div>
          </main>
        </div>
      </div>
    </Page>
  );
});

Home.displayName = 'Home';

export default Home;

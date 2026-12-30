import classNames from 'classnames';
import { FC, KeyboardEvent, memo, useCallback, useEffect, useRef, useState } from 'react';
import { TbBriefcase, TbCertificate, TbCode, TbMail, TbUser } from 'react-icons/tb';

import { SectionId } from '../data/data';

// ==============================
// Definizione tab (id = SectionId, così coincidono con le ancore #about, #skills, ...)
// ==============================
export const tabs = [
  { id: SectionId.About, label: 'Su di me', Icon: TbUser },
  { id: SectionId.Skills, label: 'Skills', Icon: TbCode },
  { id: SectionId.Portfolio, label: 'Portfolio', Icon: TbBriefcase },
  { id: SectionId.Certifications, label: 'Attestati', Icon: TbCertificate },
  { id: SectionId.Contact, label: 'Contatti', Icon: TbMail },
] as const;

export type TabId = (typeof tabs)[number]['id'];

export const isTabId = (value: string): value is TabId => tabs.some(tab => tab.id === value);

export const TAB_PANEL_ID = 'tab-panel';
export const tabButtonId = (id: TabId) => `tab-${id}`;

interface TabBarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

// Posizione/dimensione dello slider, misurate sul bottone della tab attiva
interface SliderRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const TabBar: FC<TabBarProps> = memo(({ activeTab, setActiveTab }) => {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const [slider, setSlider] = useState<SliderRect | null>(null);
  // Il primo posizionamento avviene senza transizione (niente "volo" dall'angolo in alto)
  const [animate, setAnimate] = useState(false);

  // Lo slider segue la tab attiva misurandone la posizione reale: funziona sia in
  // orizzontale (tab di larghezza diversa) sia in verticale, e si riallinea al resize.
  useEffect(() => {
    const index = tabs.findIndex(tab => tab.id === activeTab);
    const measure = () => {
      const btn = buttonRefs.current[index];
      if (!btn) return;
      setSlider({
        top: btn.offsetTop,
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
      });
    };
    measure();

    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [activeTab]);

  useEffect(() => {
    if (!slider || animate) return undefined;
    const raf = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(raf);
  }, [slider, animate]);

  // Porta in vista la tab attiva quando la sidebar verticale scorre (finestre basse)
  useEffect(() => {
    const index = tabs.findIndex(tab => tab.id === activeTab);
    buttonRefs.current[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTab]);

  // Navigazione da tastiera stile WAI-ARIA tabs: ←/→ (e ↑/↓ per la sidebar verticale), Home/End
  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const current = tabs.findIndex(tab => tab.id === activeTab);
      let nextIndex: number | null = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (current + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
        nextIndex = (current - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      buttonRefs.current[nextIndex]?.focus();
    },
    [activeTab, setActiveTab],
  );

  return (
    // Mobile/tablet: barra orizzontale. lg+: sidebar verticale a larghezza fissa
    <nav className="relative z-40 shrink-0 border-b border-ide-bg-600 bg-ide-bg-800 lg:w-[180px] lg:border-b-0 lg:border-r">
      <div
        aria-label="Sezioni del portfolio"
        className="no-scrollbar relative mx-auto flex h-full max-w-screen-lg items-stretch whitespace-nowrap sm:px-2 lg:mx-0 lg:max-w-none lg:flex-col lg:justify-start lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:py-2"
        onKeyDown={onKeyDown}
        ref={listRef}
        role="tablist"
      >
        {/* Slider della tab attiva: sfondo + indicatore (sotto su mobile, a sinistra su lg+) */}
        <div
          aria-hidden="true"
          className={classNames(
            'pointer-events-none absolute rounded-t border-b-2 border-mint-400 bg-mint-400/15',
            'lg:rounded-none lg:rounded-r lg:border-b-0 lg:border-l-2',
            animate && 'transition-[top,left,width,height] duration-200 ease-[ease]',
            !slider && 'opacity-0',
          )}
          style={slider ?? undefined}
        />

        {tabs.map(({ id, label, Icon }, i) => {
          const active = id === activeTab;
          return (
            <button
              aria-controls={TAB_PANEL_ID}
              aria-label={label}
              aria-selected={active}
              className={classNames(
                // icona sopra, label sotto, centrati
                // sopra lo slider; l'indicatore della tab attiva è solo sullo slider
                'relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 font-mono text-[11px] leading-4 tracking-tight transition-colors duration-200',
                'sm:px-3 sm:py-3 sm:text-sm sm:tracking-normal',
                // lg+: tab impilate
                'lg:w-full lg:flex-none lg:shrink-0 lg:py-4',
                'focus:outline-none focus-visible:bg-ide-bg-700/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint-400',
                active ? 'text-mint-400' : 'text-code-white-muted hover:text-mint-400/60',
              )}
              id={tabButtonId(id)}
              key={id}
              onClick={() => setActiveTab(id)}
              ref={el => {
                buttonRefs.current[i] = el;
              }}
              role="tab"
              tabIndex={active ? 0 : -1}
              type="button"
            >
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
});

TabBar.displayName = 'TabBar';
export default TabBar;

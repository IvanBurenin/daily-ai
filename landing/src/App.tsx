import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckSquare,
  ChevronDown,
  Menu,
  MessageCircle,
  NotebookPen,
  Send,
  Sparkles,
  Sprout,
  Target,
  X,
} from "lucide-react";
import { GardenSim } from "./components/GardenSim";
import { Phone } from "./components/Phone";
import { TreeMark } from "./components/TreeMark";
import {
  BOT_HANDLE,
  BOT_URL,
  GITHUB_URL,
  LANGUAGES,
  copy,
  meta,
  type Copy,
  type Lang,
} from "./content";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const featureIcons = {
  habit: CheckSquare,
  goal: Target,
  task: NotebookPen,
  garden: Sprout,
  ai: Sparkles,
  progress: BarChart3,
};

function GithubMark({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("daily.lang");
    if (LANGUAGES.some((item) => item.value === saved)) {
      return saved as Lang;
    }
  } catch {
    /* storage can be unavailable */
  }
  return "en";
}

function LangSelect({
  lang,
  label,
  onChange,
  placement = "down",
}: {
  lang: Lang;
  label: string;
  onChange: (lang: Lang) => void;
  placement?: "down" | "up";
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = LANGUAGES.find((item) => item.value === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const index = LANGUAGES.findIndex((item) => item.value === lang);
    const target = optionRefs.current[index] ?? optionRefs.current[0];
    target?.focus();
  }, [open, lang]);

  function select(value: Lang) {
    onChange(value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = optionRefs.current.findIndex(
      (option) => option === document.activeElement,
    );
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const offset = event.key === "ArrowDown" ? 1 : -1;
      const next = (index + offset + LANGUAGES.length) % LANGUAGES.length;
      optionRefs.current[next]?.focus();
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : LANGUAGES.length - 1;
      optionRefs.current[next]?.focus();
      return;
    }
    if (event.key === "Tab") {
      event.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className={`lang-select${open ? " is-open" : ""}${
        placement === "up" ? " lang-select--up" : ""
      }`}
    >
      <button
        ref={buttonRef}
        type="button"
        className="lang-select-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span>{current.label}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open ? (
        <div
          className="lang-menu"
          role="listbox"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
        >
          {LANGUAGES.map((item, index) => (
            <button
              key={item.value}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={item.value === lang}
              className={`lang-option${item.value === lang ? " is-selected" : ""}`}
              onClick={() => select(item.value)}
            >
              <span>{item.label}</span>
              {item.value === lang ? <Check size={14} aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Button({
  href,
  children,
  light = false,
  small = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  small?: boolean;
}) {
  return (
    <a
      className={`button${light ? " button--light" : ""}${small ? " button--small" : ""}`}
      href={href}
    >
      <Send size={small ? 15 : 18} aria-hidden="true" />
      {children}
    </a>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const t: Copy = copy[lang];

  useEffect(() => {
    try {
      localStorage.setItem("daily.lang", lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", meta[lang].description);
  }, [lang]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function closeMenuAndFocus() {
    setMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!menuOpen) return;
    const node = menuRef.current;
    const getFocusable = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenuAndFocus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navLinks = useMemo(
    () =>
      [
        ["#features", t.nav.features],
        ["#garden", t.nav.garden],
        ["#ai", t.nav.ai],
        ["#progress", t.nav.progress],
        ["#start", t.nav.start],
      ] as const,
    [t],
  );

  return (
    <div id="top" className={`lang-${lang}`}>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Daily">
            <img className="brand-mark" src={asset("app-icon.png")} alt="" width={34} height={34} />
            <span className="brand-name">Daily</span>
          </a>

          <nav className="desktop-nav" aria-label={t.mainNav}>
            {navLinks.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <LangSelect lang={lang} label={t.langLabel} onChange={setLang} />
            <Button href={BOT_URL} small>
              {t.cta}
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-button"
              aria-label={menuOpen ? t.close : t.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={menuRef}
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
        >
          <div className="mobile-menu-head">
            <a className="brand" href="#top" onClick={closeMenu} aria-label="Daily">
              <img
                className="brand-mark"
                src={asset("app-icon.png")}
                alt=""
                width={32}
                height={32}
              />
              <span className="brand-name">Daily</span>
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="menu-close"
              onClick={closeMenuAndFocus}
              aria-label={t.close}
            >
              <span>{t.close}</span>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t.mobileNav}>
            {navLinks.map(([href, label], index) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                style={{ animationDelay: `${90 + index * 40}ms` }}
              >
                {label}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <LangSelect
              lang={lang}
              label={t.langLabel}
              onChange={setLang}
              placement="up"
            />
            <Button href={BOT_URL}>{t.cta}</Button>
            <a className="text-link" href={GITHUB_URL} onClick={closeMenu}>
              <GithubMark /> GitHub
            </a>
          </div>
        </div>
      )}

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">{t.hero.title}</h1>
              <p className="hero-lede">{t.hero.lede}</p>
              <div className="hero-actions">
                <Button href={BOT_URL}>{t.hero.primary}</Button>
                <a className="button button--ghost" href="#features">
                  {t.hero.secondary}
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-note">{t.hero.note}</p>
            </div>

            <div className="hero-stage">
              <div className="hero-stage-inner">
                <span className="hero-orbit" aria-hidden="true" />
                <span className="hero-orbit hero-orbit--inner" aria-hidden="true" />
                <TreeMark label={t.hero.treeAlt} />
              </div>
            </div>
          </div>

          <div className="container facts">
            {t.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <b>{fact.value}</b>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="section section--surface" aria-labelledby="features-title">
          <div className="container split-head">
            <h2 id="features-title">{t.features.title}</h2>
            <p>{t.features.lede}</p>
          </div>
          <div className="container feature-grid">
            {t.features.items.map((item, index) => {
              const Icon = featureIcons[item.icon];
              return (
                <article
                  className="feature"
                  key={item.title}
                  style={{ transitionDelay: `${(index % 3) * 70}ms` }}
                >
                  <span className="feature-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="garden" className="section section--forest" aria-labelledby="garden-title">
          <div className="container garden-grid">
            <div className="garden-copy">
              <h2 id="garden-title">{t.garden.title}</h2>
              <p className="section-lede">{t.garden.lede}</p>
              <ul className="check-list">
                {t.garden.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={17} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a className="text-link text-link--light" href={BOT_URL}>
                {t.garden.cta}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="garden-visual">
              <GardenSim labels={t.garden.sim} />
            </div>
          </div>
        </section>

        <section id="ai" className="section section--paper" aria-labelledby="ai-title">
          <div className="container ai-grid">
            <div className="ai-visual">
              <Phone src="screens/ai.png" alt={t.aiAlt} />
            </div>
            <div className="ai-copy">
              <h2 id="ai-title">{t.ai.title}</h2>
              <p className="section-lede">{t.ai.lede}</p>
              <ul className="check-list check-list--dark">
                {t.ai.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={17} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <ul className="prompt-list" aria-label={t.ai.examplesLabel}>
                {t.ai.examples.map((example) => (
                  <li key={example}>
                    <MessageCircle size={16} aria-hidden="true" />
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="progress" className="section section--paper2" aria-labelledby="progress-title">
          <div className="container progress-grid">
            <div className="progress-copy">
              <h2 id="progress-title">{t.progress.title}</h2>
              <p className="section-lede">{t.progress.lede}</p>
              <ul className="check-list check-list--dark">
                {t.progress.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={17} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a className="text-link" href={BOT_URL}>
                {t.progress.cta}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="progress-visual">
              <Phone src="screens/progress.png" alt={t.progressAlt} />
            </div>
          </div>
        </section>

        <section id="start" className="section section--surface" aria-labelledby="start-title">
          <div className="container steps-head">
            <h2 id="start-title">{t.steps.title}</h2>
            <p>{t.steps.lede}</p>
          </div>
          <ol className="container steps">
            {t.steps.items.map((item, index) => (
              <li className="step" key={item.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="final" aria-labelledby="final-title">
          <div className="container final-inner">
            <img className="final-mark" src={asset("app-icon.png")} alt="" width={74} height={74} />
            <h2 id="final-title">{t.final.title}</h2>
            <p>{t.final.lede}</p>
            <Button href={BOT_URL} light>
              {t.final.cta}
            </Button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Daily">
              <img className="brand-mark" src={asset("app-icon.png")} alt="" width={30} height={30} />
              <span className="brand-name">Daily</span>
            </a>
            <p>{t.footer.tagline}</p>
          </div>
          <div className="footer-links">
            <a href={BOT_URL}>{t.footer.telegram}</a>
            <span className="footer-handle">{BOT_HANDLE}</span>
            <a href={GITHUB_URL}>
              <GithubMark /> {t.footer.github}
            </a>
            <a href="#top">{t.footer.top}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


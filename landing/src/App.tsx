import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckSquare,
  Menu,
  MessageCircle,
  NotebookPen,
  Send,
  Sparkles,
  Sprout,
  Target,
  X,
} from "lucide-react";
import { Phone } from "./components/Phone";
import {
  BOT_HANDLE,
  BOT_URL,
  GITHUB_URL,
  copy,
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
    if (saved === "ru" || saved === "en") return saved;
  } catch {
    /* storage can be unavailable */
  }
  return "ru";
}

function LangToggle({
  lang,
  label,
  onChange,
}: {
  lang: Lang;
  label: string;
  onChange: (lang: Lang) => void;
}) {
  return (
    <div className="lang-toggle" role="group" aria-label={label}>
      {(["ru", "en"] as const).map((value) => (
        <button
          key={value}
          type="button"
          className={lang === value ? "active" : ""}
          aria-pressed={lang === value}
          onClick={() => onChange(value)}
        >
          {value.toUpperCase()}
        </button>
      ))}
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
  const [scroll, setScroll] = useState({ scrolled: false, progress: 0 });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const t: Copy = copy[lang];

  useEffect(() => {
    try {
      localStorage.setItem("daily.lang", lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
    document.title =
      lang === "ru"
        ? "Daily — тихий сад твоих привычек"
        : "Daily — a quiet garden for your habits";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      lang === "ru"
        ? "Daily — привычки, цели и тихий сад в Telegram. Маленькие шаги, ясные цели и сад, который растёт вместе с тобой."
        : "Daily — habits, goals and a quiet garden in Telegram. Small steps, clear goals and a garden that grows with you.",
    );
  }, [lang]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll({
        scrolled: window.scrollY > 12,
        progress: max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0,
      });
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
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

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        {lang === "ru" ? "К содержанию" : "Skip to content"}
      </a>

      <header className={`site-header${scroll.scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Daily">
            <img className="brand-mark" src={asset("app-icon.png")} alt="" width={34} height={34} />
            <span className="brand-name">Daily</span>
          </a>

          <nav className="desktop-nav" aria-label={lang === "ru" ? "Основная навигация" : "Main navigation"}>
            {navLinks.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <LangToggle lang={lang} label={t.langLabel} onChange={setLang} />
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
        <span
          className="scroll-progress"
          style={{ transform: `scaleX(${scroll.progress})` }}
          aria-hidden="true"
        />
      </header>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label={lang === "ru" ? "Мобильная навигация" : "Mobile navigation"}>
            {navLinks.map(([href, label], index) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                style={{ transitionDelay: `${index * 35}ms` }}
              >
                {label}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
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
                <a className="text-link" href="#features">
                  {t.hero.secondary}
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-note">{t.hero.note}</p>
            </div>

            <div className="hero-stage" aria-label={lang === "ru" ? "Экраны Daily" : "Daily screens"}>
              <span className="hero-orbit" aria-hidden="true" />
              <Phone src="screens/garden.png" alt="" hidden className="phone--back" />
              <Phone
                src="screens/today.png"
                alt={lang === "ru" ? "Экран «Сегодня» в Daily" : "Daily Today screen"}
                className="phone--front"
              />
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
              <img
                className="garden-shot"
                src={asset("screens/garden-canvas.png")}
                alt={lang === "ru" ? "Сад Daily с деревом, цветами и скамьёй" : "Daily garden with a tree, flowers and a bench"}
                loading="eager"
                decoding="async"
                width={812}
                height={540}
              />
              <span className="garden-rule" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="ai" className="section section--paper" aria-labelledby="ai-title">
          <div className="container ai-grid">
            <div className="ai-visual">
              <Phone
                src="screens/ai.png"
                alt={lang === "ru" ? "ИИ-ассистент Daily" : "Daily AI assistant"}
              />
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
              <ul className="prompt-list" aria-label={lang === "ru" ? "Примеры запросов" : "Example prompts"}>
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
              <Phone
                src="screens/progress.png"
                alt={lang === "ru" ? "Экран прогресса Daily" : "Daily progress screen"}
              />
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
          <p className="footer-note">{t.footer.note}</p>
        </div>
      </footer>
    </div>
  );
}


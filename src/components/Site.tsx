import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { dict, LANGS, langPath, malagaPath, MALAGA_PATH, packagePath, type Lang, type Dict } from "@/content/i18n";
import { malaga } from "@/content/malaga";
import { malagaEs } from "@/content/malaga-es";
import { EMAIL, INSTAGRAM_URL, TALLY_URL, WHATSAPP_DISPLAY, whatsappLink } from "@/content/site";
import { REELS } from "@/content/reels";
import { Instagram, Play } from "lucide-react";
// Anna's own photographs, bundled with the site so they work on any host
// (Lovable, Cloudflare Pages, Netlify...). To swap a photo, replace the file
// in src/assets keeping the same name, or update the import below.
import heroVerticalAsset from "@/assets/IMG_2489.jpg";
import detailAsset from "@/assets/IMG_2329.jpg";
import creatorAsset from "@/assets/wedding-content-creator.jpg";


function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e?.isIntersecting && (el.classList.add("is-visible"), io.disconnect()),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

/** The WhatsApp glyph, used by the contact button, the footer and the
 *  floating chat button in the bottom-right corner. */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
    </svg>
  );
}

export type SitePage = "home" | "packages" | "malaga";

export function Site({ lang, page = "home" }: { lang: Lang; page?: SitePage }) {
  const t = dict[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    try { sessionStorage.setItem("aws-lang", lang); } catch { /* ignore */ }
  }, [lang]);
  const wa = whatsappLink(t.whatsapp.msg);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:p-3">Skip to content</a>
      <Header t={t} lang={lang} page={page} />
      <main id="main" className={page === "packages" ? "pt-20" : undefined}>
        {page === "packages" ? <Packages t={t} lang={lang} /> : page === "malaga" ? <Malaga t={t} lang={lang} wa={wa} /> : <>
        <Hero t={t} />
        <Intro t={t} />
        <Services t={t} />
        <Reels t={t} />
        <Experience t={t} />
        <About t={t} />
        <Faq t={t} />
        <Contact t={t} wa={wa} />

        </>}
      </main>
      <Footer t={t} wa={wa} lang={lang} />
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp.label}
          className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105">
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      )}
    </>
  );
}

function Header({ t, lang, page }: { t: Dict; lang: Lang; page: SitePage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const links = [["home", "#top"], ["about", "#about"], ["services", "#services"], ["contact", "#contact"]] as const;
  const solid = scrolled || open || page === "packages";
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? "bg-background/95 text-foreground backdrop-blur border-b" : "text-ivory"}`}>
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to={langPath(lang)} hash="top" className="font-serif text-2xl tracking-tight">Anna <em className="italic">WedStories</em></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map(([k, h]) => <Link key={k} to={langPath(lang)} hash={h.slice(1)} className="eyebrow opacity-80 transition-opacity hover:opacity-100">{t.nav[k]}</Link>)}
          <Link to={packagePath(lang)} aria-current={page === "packages" ? "page" : undefined} className="eyebrow opacity-80 hover:opacity-100">{t.packages.eyebrow}</Link>
        </nav>
        <div className="flex items-center gap-4">
          <LangSwitch lang={lang} label={t.nav.lang} page={page} />
          <Link to={langPath(lang)} hash="contact" className={`btn hidden md:inline-flex ${solid ? "btn-solid" : "btn-outline-light"}`}>{t.nav.cta}</Link>
          <button className="lg:hidden p-2" aria-expanded={open} aria-controls="mnav" aria-label={open ? t.nav.close : t.nav.menu} onClick={() => setOpen(!open)}>
            <span className={`block h-px w-6 bg-current transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`mt-1.5 block h-px w-6 bg-current transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <div id="mnav" hidden={!open} className="lg:hidden border-t bg-background px-5 pb-8 pt-4 animate-rise">
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map(([k, h]) => <Link key={k} to={langPath(lang)} hash={h.slice(1)} onClick={() => setOpen(false)} className="border-b py-4 font-serif text-3xl">{t.nav[k]}</Link>)}
          <Link to={packagePath(lang)} onClick={() => setOpen(false)} className="border-b py-4 font-serif text-3xl">{t.packages.eyebrow}</Link>
        </nav>
        <Link to={langPath(lang)} hash="contact" onClick={() => setOpen(false)} className="btn btn-solid mt-6 w-full">{t.nav.cta}</Link>
      </div>
    </header>
  );
}

function LangSwitch({ lang, label, page }: { lang: Lang; label: string; page: SitePage }) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-2 eyebrow">
        {LANGS.map((l, i) => (
          <li key={l} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="opacity-40">/</span>}
            <Link to={page === "packages" ? packagePath(l) : page === "malaga" ? malagaPath(l) : langPath(l)} hrefLang={l} aria-current={l === lang ? "page" : undefined}
              className={`py-2 ${l === lang ? "underline underline-offset-4" : "opacity-60 hover:opacity-100"}`}>{l.toUpperCase()}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero({ t }: { t: Dict }) {
  return (
    <section id="top" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1400px] items-center gap-6 px-5 pb-14 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-36">
        <div className="order-2 min-w-0 lg:order-1">
          <p className="eyebrow animate-rise">{t.hero.location}</p>
          <h1 className="display mt-5 max-w-3xl animate-rise [animation-delay:150ms] lg:tracking-[-0.015em]">{t.hero.title}</h1>
          <p className="mt-6 max-w-md text-lg opacity-90 animate-rise [animation-delay:300ms]">{t.hero.sub}</p>
          <div className="mt-10 flex flex-wrap gap-3 animate-rise [animation-delay:450ms]">
            <a href="#contact" className="btn btn-light">{t.hero.cta}</a>
            <a href="#reels" className="btn btn-outline-light">{t.hero.cta2}</a>
          </div>
        </div>
        <div className="order-1 w-full max-w-[280px] justify-self-center overflow-hidden sm:max-w-[380px] lg:order-2 lg:max-w-[520px] lg:justify-self-end">
          <img src={heroVerticalAsset} alt={t.hero.alt} width={1200} height={2133} fetchPriority="high"
            className="aspect-[3/4] max-h-[44svh] w-full object-cover animate-slowzoom lg:aspect-auto lg:h-[min(78svh,760px)] lg:max-h-none" />
        </div>
      </div>
    </section>
  );
}

function Intro({ t }: { t: Dict }) {
  return (
    <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-40">
      <Reveal className="md:col-span-5 md:col-start-1">
        <img src={detailAsset} alt={t.intro.alt} width={1000} height={1776} loading="lazy" className="h-auto w-full" />
      </Reveal>
      <Reveal className="flex flex-col justify-center md:col-span-6 md:col-start-7">
        <p className="eyebrow text-taupe">{t.intro.eyebrow}</p>
        <p className="mt-8 font-serif text-3xl leading-snug md:text-4xl">{t.intro.p1}</p>
        <p className="mt-8 max-w-lg text-muted-foreground leading-relaxed">{t.intro.p2}</p>
      </Reveal>
    </section>
  );
}

function Services({ t }: { t: Dict }) {
  return (
    <section id="services" className="bg-secondary py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-taupe">{t.services.eyebrow}</p>
            <h2 className="headline mt-5 max-w-xl">{t.services.title}</h2>
          </div>
        </Reveal>
        <div className="mt-16 grid border-t md:grid-cols-3">
          {t.services.items.map((s, i) => (
            <Reveal key={s.t} className="border-b py-10 md:border-b-0 md:border-r md:px-8 md:py-14 md:first:pl-0 md:last:border-r-0">
              <span className="font-serif text-6xl italic text-taupe">0{i + 1}</span>
              <h3 className="mt-8 text-3xl">{s.t}</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Packages({ t, lang }: { t: Dict; lang: Lang }) {
  const p = t.packages;
  return (
    <section id="packages" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-taupe">{p.eyebrow}</p>
        <h1 className="headline mt-5">{p.title}</h1>
        <h2 className="mt-8 font-serif text-3xl leading-snug md:text-4xl">{p.lead}</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">{p.intro}</p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
        {p.items.map((item, i) => (
          <Reveal key={item.name} className={i === 1 ? "flex flex-col border border-foreground bg-secondary p-[10px]" : "flex flex-col border p-[10px]"}>
            <span className="eyebrow text-taupe">0{i + 1}</span>
            <h3 className="mt-4 font-serif text-2xl tracking-[0.2em]">{item.name}</h3>
            <p className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 border-b pb-6 font-serif text-3xl">
              <span>{item.hours}</span>
              <span>{item.price}</span>
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">{item.tagline}</p>
            <p className="eyebrow mt-8 text-taupe">{p.coverageLabel}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed">
              {item.coverage.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="eyebrow mt-8 text-taupe">{p.includedLabel}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {item.included.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <Link to={langPath(lang)} hash="contact" className="btn btn-ghost mt-8 self-start">{t.nav.cta}</Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="font-serif text-3xl">{p.addOns.title}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{p.addOns.sub}</p>
          <ul className="mt-8 border-t">
            {p.addOns.items.map((a) => (
              <li key={a.name} className="border-b py-5">
                <p className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span className="font-serif text-xl">{a.name}</span>
                  <span className="font-serif text-xl">{a.price}</span>
                </p>
                {a.d && <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{a.d}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <h2 className="font-serif text-3xl">{p.travel.title}</h2>
          <ul className="mt-8 border-t">
            {p.travel.items.map((tr) => (
              <li key={tr.place} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b py-5">
                <span className="font-serif text-xl">{tr.place}</span>
                <span className="text-sm text-taupe">{tr.fee}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-16 border-t pt-10">
        <p className="max-w-2xl font-serif text-2xl italic leading-snug">{p.note}</p>
        <Link to={langPath(lang)} hash="contact" className="btn btn-solid mt-8 inline-flex">{t.nav.cta}</Link>
      </Reveal>
    </section>
  );
}


// Landing page for /wedding-content-creator-malaga. English only, single
// column (Anna's rule for text-heavy sections), and it reuses the Reels and
// Contact sections from the home page.
function Malaga({ t, lang, wa }: { t: Dict; lang: Lang; wa: string | null }) {
  const m: typeof malaga = lang === "es" ? malagaEs : malaga;
  return (
    <>
      <section id="top" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1400px] items-center gap-6 px-5 pb-14 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-36">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="eyebrow animate-rise">{m.hero.eyebrow}</p>
            <h1 className="display mt-5 max-w-3xl animate-rise [animation-delay:150ms] lg:tracking-[-0.015em]">{m.hero.title}</h1>
            <p className="mt-6 max-w-md text-lg opacity-90 animate-rise [animation-delay:300ms]">{m.hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-3 animate-rise [animation-delay:450ms]">
              <a href="#contact" className="btn btn-light">{m.hero.cta}</a>
              <a href="#reels" className="btn btn-outline-light">{m.hero.cta2}</a>
            </div>
          </div>
          <div className="order-1 w-full max-w-[280px] justify-self-center overflow-hidden sm:max-w-[380px] lg:order-2 lg:max-w-[520px] lg:justify-self-end">
            <img src={creatorAsset} alt={m.hero.alt} width={1060} height={1498} fetchPriority="high"
              className="aspect-[3/4] max-h-[44svh] w-full object-cover animate-slowzoom lg:aspect-auto lg:h-[min(78svh,760px)] lg:max-h-none" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="eyebrow text-taupe">{m.what.eyebrow}</p>
          <h2 className="headline mt-5">{m.what.title}</h2>
          <p className="mt-8 leading-relaxed text-muted-foreground">{m.what.p1}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{m.what.p2}</p>
        </Reveal>
      </section>

      <section className="bg-secondary py-24 md:py-36">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal>
            <h2 className="headline">{m.details.title}</h2>
          </Reveal>
          <ul className="mt-12 border-t">
            {m.details.items.map((d, i) => (
              <Reveal key={d.t}>
                <li className="border-b py-8">
                  <span className="eyebrow text-taupe">0{i + 1}</span>
                  <h3 className="mt-4 font-serif text-2xl">{d.t}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{d.d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="eyebrow text-taupe">{m.local.eyebrow}</p>
          <h2 className="headline mt-5">{m.local.title}</h2>
          <p className="mt-8 leading-relaxed text-muted-foreground">{m.local.p1}</p>
          <p className="eyebrow mt-10 text-taupe">{m.local.travelLabel}</p>
          <ul className="mt-4 border-t">
            {m.local.travel.map((tr) => (
              <li key={tr.place} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b py-4">
                <span className="font-serif text-lg">{tr.place}</span>
                <span className="text-sm text-taupe">{tr.fee}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reels t={t} />

      <section className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="eyebrow text-taupe">{m.packages.eyebrow}</p>
          <h2 className="headline mt-5">{m.packages.title}</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{m.packages.sub}</p>
        </Reveal>
        <ul className="mt-12 border-t">
          {m.packages.items.map((item) => (
            <Reveal key={item.name}>
              <li className="border-b py-8">
                <h3 className="font-serif text-xl tracking-[0.2em]">{item.name}</h3>
                <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 font-serif text-2xl">
                  <span>{item.hours}</span>
                  <span>{item.price}</span>
                </p>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{item.note}</p>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <p className="leading-relaxed text-muted-foreground">{m.packages.addOns}</p>
          <Link to={packagePath(lang)} className="btn btn-solid mt-8 inline-flex">{m.packages.cta}</Link>
        </Reveal>
      </section>

      <Contact t={t} wa={wa} />
    </>
  );
}

function Reels({ t }: { t: Dict }) {
  const r = t.reels;
  return (
    <section id="reels" className="bg-secondary py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-taupe">{r.eyebrow}</p>
            <h2 className="headline mt-5 max-w-xl">{r.title}</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{r.sub}</p>
          </div>
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost shrink-0">
              <Instagram className="size-4" aria-hidden />
              {r.follow}
            </a>
          )}
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REELS.map((reel, i) => (
            <Reveal key={reel.id}>
              <a href={reel.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden">
                <img src={reel.thumb} alt={r.alts[i]} width={1080} height={1920} loading="lazy"
                  className="aspect-[9/16] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-overlay opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:scale-110">
                  <Play className="size-4 translate-x-[1px]" aria-hidden />
                </span>
                <span className="sr-only">{r.watch}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience({ t }: { t: Dict }) {
  return (
    <section className="bg-primary py-24 text-primary-foreground md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-taupe">{t.experience.eyebrow}</p>
          <h2 className="headline mt-5">{t.experience.title}</h2>
        </Reveal>
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {t.experience.steps.map((s, i) => (
            <Reveal key={s.t}>
              <li className="border-t border-taupe/40 pt-8">
                <span className="eyebrow text-taupe">0{i + 1}</span>
                <h3 className="mt-6 text-3xl">{s.t}</h3>
                <p className="mt-4 leading-relaxed opacity-75">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About({ t }: { t: Dict }) {
  return (
    <section id="about" className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-40">
      <Reveal className="order-2 flex flex-col justify-center md:order-1 md:col-span-5">
        <p className="eyebrow text-taupe">{t.about.eyebrow}</p>
        <h2 className="headline mt-5">{t.about.title}</h2>
        <p className="mt-8 text-lg leading-relaxed">{t.about.p1}</p>
        <p className="mt-8 text-lg leading-relaxed">{t.about.p2}</p>
      </Reveal>
      <Reveal className="order-1 md:order-2 md:col-span-6 md:col-start-7">
        <img src={creatorAsset} alt={t.about.alt} width={1060} height={1498} loading="lazy" className="h-auto w-full" />
      </Reveal>
    </section>
  );
}

function Faq({ t }: { t: Dict }) {
  const f = t.faq;
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-36">
      <Reveal className="text-center">
        <p className="eyebrow text-taupe">{f.eyebrow}</p>
        <h2 className="headline mt-5">{f.title}</h2>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted-foreground">{f.sub}</p>
      </Reveal>
      <Reveal className="mt-14">
        <ul className="border-t">
          {f.items.map((item) => (
            <li key={item.q} className="border-b">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-serif text-xl leading-snug md:text-2xl [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span aria-hidden className="mt-1 shrink-0 font-sans text-2xl leading-none text-taupe transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-8 -mt-2 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>

  );
}

function Contact({ t, wa }: { t: Dict; wa: string | null }) {

  const c = t.contact;
  return (
    <section id="contact" className="bg-secondary py-24 md:py-36">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <p className="eyebrow text-taupe">{c.eyebrow}</p>
        <h2 className="headline mt-5">{c.title}</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">{c.sub}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{c.submit}</a>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost inline-flex items-center gap-2"><WhatsAppIcon className="h-4 w-4" />{t.whatsapp.label}</a>}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          {c.emailLabel}{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 hover:text-foreground">{EMAIL}</a>
        </p>
        {wa && (
          <p className="mt-2 text-sm text-muted-foreground">
            {c.whatsappLabel}{" "}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">{WHATSAPP_DISPLAY}</a>
          </p>
        )}
        <p className="mt-10 text-xs text-muted-foreground">
          <Link to="/privacy" className="underline">{t.footer.privacy}</Link>
        </p>
      </Reveal>
    </section>
  );
}

function Footer({ t, wa, lang }: { t: Dict; wa: string | null; lang: Lang }) {
  const links = [["about", "#about"], ["services", "#services"], ["contact", "#contact"]] as const;
  return (
    <footer className="mx-auto max-w-[1400px] px-5 py-16 md:px-10">
      <div className="flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="font-serif text-3xl">Anna <em>WedStories</em></p>
          <p className="mt-2 text-sm text-muted-foreground">{t.footer.location}</p>
        </div>
        <nav aria-label={t.footer.nav} className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {links.map(([k, h]) => <Link key={k} to={langPath(lang)} hash={h.slice(1)} className="eyebrow hover:underline">{t.nav[k]}</Link>)}
          <Link to={packagePath(lang)} className="eyebrow hover:underline">{t.packages.eyebrow}</Link>
          <Link to={langPath(lang)} hash="faq" className="eyebrow hover:underline">{t.faq.eyebrow}</Link>
          <Link to={MALAGA_PATH} className="eyebrow hover:underline">{malaga.footer}</Link>

          {INSTAGRAM_URL && <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"><Instagram className="size-5" aria-hidden /></a>}
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="eyebrow hover:underline">WhatsApp</a>}
        </nav>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-4 border-t pt-6 text-xs text-muted-foreground md:flex-row">
        <p>© {new Date().getFullYear()} Anna WedStories. {t.footer.rights}</p>
        <Link to="/privacy" className="hover:underline">{t.footer.privacy}</Link>
      </div>
    </footer>
  );
}

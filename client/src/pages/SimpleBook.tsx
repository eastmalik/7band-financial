import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Check, Download, FileText, Menu, ShoppingCart, Smartphone, X } from "lucide-react";
import { BOOKING_URL, EVENT_LABEL, EVENT_URL } from "@/lib/links";
import {
  BOOK_AUTHOR,
  BOOK_BUY_URL,
  BOOK_CHAPTERS,
  BOOK_COVER,
  BOOK_DISCLOSURE,
  BOOK_FREE_FORM_ID,
  BOOK_FREE_FORM_URL,
  BOOK_GOOD_FIT,
  BOOK_PITCH,
  BOOK_POOR_FIT,
  BOOK_STATUS,
  BOOK_SUBTITLE,
  BOOK_TITLE,
} from "@/lib/book";

const FORM_EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

/** The three ways to read the book. Paperback and Kindle are both on Amazon. */
const WAYS = [
  {
    tag: "Paperback",
    title: "The printed book",
    body: "Shipped by Amazon. Ten chapters, a glossary, and the questions to take into any meeting with any agent.",
    cta: "Buy on Amazon",
    href: BOOK_BUY_URL,
    icon: <BookOpen size={22} />,
  },
  {
    tag: "Kindle",
    title: "The Kindle edition",
    body: "Read it in the Kindle app on your phone, tablet or computer, or on a Kindle.",
    cta: "Get it on Kindle",
    href: BOOK_BUY_URL,
    icon: <Smartphone size={22} />,
  },
  {
    tag: "Digital copy · PDF · free",
    title: "The free digital copy",
    body: "The whole book as a PDF, free from Malik. Read it on a phone, a tablet or a computer, and keep it.",
    cta: "Send me the digital copy",
    href: "#digital",
    icon: <FileText size={22} />,
  },
];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
      <span className="h-px w-7 bg-[#b8892e]" /> {children}
    </div>
  );
}

export default function SimpleBook() {
  const [menuOpen, setMenuOpen] = useState(false);

  // GoHighLevel's helper script sizes the free-copy form to fit.
  useEffect(() => {
    if (!document.querySelector(`script[src="${FORM_EMBED_SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = FORM_EMBED_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/lifetime-loc", label: "Lifetime LOC" },
    { href: "/game-map", label: "Roadmap" },
    { href: "/about", label: "About" },
    { href: "/the-book", label: "Book" },
  ];

  return (
    <div className="view-mode-enter min-h-screen overflow-x-hidden bg-[#f8fbff] font-body text-[#132945]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#dbe7f5] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-7 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="simple-logo-shield">
              <img src="/manus-storage/7band-logo-clean_7b539e21.png" alt="7Band Financial Agency" className="h-full w-full object-contain mix-blend-multiply" />
            </span>
            <span className="font-display text-sm font-black tracking-[0.03em] text-[#0b1f3a] sm:text-base">
              7Band <span className="text-[#2563eb]">Financial</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="font-tactical text-sm font-bold uppercase tracking-[0.1em] text-[#425b78] transition-colors hover:text-[#2563eb]">
                {item.label}
              </Link>
            ))}
            <a href={EVENT_URL} className="font-tactical text-sm font-bold uppercase tracking-[0.1em] text-[#425b78] transition-colors hover:text-[#2563eb]">
              {EVENT_LABEL}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hidden bg-[#0b1f3a] px-4 py-3 font-tactical text-xs font-bold uppercase tracking-[0.13em] text-white transition-all hover:bg-[#2563eb] sm:inline-flex">
              Talk With Malik
            </a>
            <button type="button" onClick={() => setMenuOpen((c) => !c)} className="inline-flex p-2 text-[#0b1f3a] lg:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#dbe7f5] bg-white px-5 py-5 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="font-tactical text-base font-bold uppercase tracking-[0.1em] text-[#26425f]">
                  {item.label}
                </Link>
              ))}
              <a href={EVENT_URL} className="font-tactical text-base font-bold uppercase tracking-[0.1em] text-[#26425f]">
                {EVENT_LABEL}
              </a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-1 bg-[#0b1f3a] px-4 py-3 text-center font-tactical text-xs font-bold uppercase tracking-[0.13em] text-white">
                Schedule a Conversation
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="bg-[#edf5ff] px-5 pb-16 pt-36 sm:px-7 sm:pt-44">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="mx-auto w-full max-w-xs border border-[#dbe7f5] bg-white p-2 shadow-[0_14px_34px_rgba(11,31,58,0.1)] lg:mx-0">
            <img src={BOOK_COVER} alt={`${BOOK_TITLE} — book cover`} className="w-full object-contain" />
          </div>
          <div>
            <Kicker>The book is out</Kicker>
            <h1 className="font-display text-4xl font-black leading-[1.05] text-[#0b1f3a] sm:text-6xl">
              The American <span className="text-[#2563eb]">Money Tree</span>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-[#526b86]">
              {BOOK_SUBTITLE}
            </p>
            <p className="mt-4 font-tactical text-xs font-bold uppercase tracking-[0.12em] text-[#2563eb]">
              By {BOOK_AUTHOR} · {BOOK_STATUS}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BOOK_BUY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#0b1f3a] px-6 py-4 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2563eb]">
                <ShoppingCart size={16} /> Paperback on Amazon
              </a>
              <a href="#digital" className="inline-flex items-center justify-center gap-2 border border-[#91a8c0] bg-white px-6 py-4 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-[#0b1f3a] transition-colors hover:border-[#2563eb]">
                <Download size={16} /> Free digital copy
              </a>
            </div>
            <p className="mt-4 font-body text-sm text-[#526b86]">
              Also on <a href={BOOK_BUY_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#2563eb] underline-offset-4 hover:underline">Kindle</a>.
            </p>
          </div>
        </div>
      </section>

      {/* THREE WAYS TO READ IT */}
      <section className="bg-white px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker>Three ways to read it</Kicker>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0b1f3a] sm:text-5xl">
              Paperback, Kindle, or the free digital copy
            </h2>
            <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-[#526b86]">
              The paperback is on Amazon. If you'd rather read on a screen, there's a Kindle edition. Or get the
              digital copy below. It's free, and it's yours to keep.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {WAYS.map((way) => {
              const external = way.href.startsWith("http");
              return (
                <div key={way.tag} className="flex flex-col border border-[#dbe7f5] bg-[#f8fbff] p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-tactical text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">{way.tag}</span>
                    <span className="text-[#b8892e]">{way.icon}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-[#0b1f3a]">{way.title}</h3>
                  <p className="mt-3 flex-1 font-body leading-relaxed text-[#526b86]">{way.body}</p>
                  <a
                    href={way.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-7 inline-flex items-center justify-center gap-2 bg-[#0b1f3a] px-5 py-3.5 font-tactical text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2563eb]"
                  >
                    {way.cta} <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREMISE */}
      <section className="bg-white px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Kicker>Why this book exists</Kicker>
          <h2 className="font-display text-3xl font-black leading-tight text-[#0b1f3a] sm:text-5xl">
            Why I wrote this guide
          </h2>
          <p className="mx-auto mt-7 max-w-3xl font-body text-lg leading-relaxed text-[#526b86]">
            {BOOK_PITCH}
          </p>
          <blockquote className="mx-auto mt-10 max-w-3xl border-l-2 border-[#b8892e] py-1 pl-7 text-left">
            <p className="font-display text-xl font-bold leading-snug text-[#0b1f3a]">
              “My first policy was designed for the death benefit instead of cash value. Once I
              understood what I had bought, I canceled that policy, and went looking for answers. I
              don't want anybody else buying a policy the way I did the first time. That's why I put
              this guide together.”
            </p>
            <p className="mt-4 font-tactical text-xs font-bold uppercase tracking-[0.12em] text-[#2563eb]">
              — Malik East, Before You Read This
            </p>
          </blockquote>
        </div>
      </section>

      {/* CHAPTERS */}
      <section className="bg-[#f2f7fc] px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <Kicker>Ten chapters · plus a full glossary</Kicker>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0b1f3a] sm:text-5xl">
              What's inside
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-[#526b86]">
              Ten chapters, in the order you'd want to learn it, then a glossary of every term and the
              important disclosures.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {BOOK_CHAPTERS.map((c) => (
              <div key={c.n} className="border border-[#dbe7f5] bg-white p-7 shadow-[0_14px_34px_rgba(11,31,58,0.06)]">
                <span className="font-tactical text-xs font-bold tracking-[0.14em] text-[#2563eb]">
                  Chapter {c.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0b1f3a]">{c.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#526b86]">{c.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIT TEST */}
      <section className="bg-white px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <Kicker>Chapter 2 — straight from the book</Kicker>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0b1f3a] sm:text-5xl">
              Including when the answer is no
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-[#526b86]">
              “There's no shame in buying term insurance. It's the right answer for a lot of
              people.” The book tells you who this product is for, and who it isn't for.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="border border-[#dbe7f5] bg-[#f8fbff] p-7">
              <div className="flex items-center gap-2">
                <Check size={18} className="text-[#2563eb]" />
                <h3 className="font-tactical text-sm font-bold uppercase tracking-[0.12em] text-[#2563eb]">Tends to fit when</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {BOOK_GOOD_FIT.map((t) => (
                  <li key={t} className="flex gap-3 font-body text-sm leading-relaxed text-[#425b78]">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#2563eb]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e4c9c9] bg-[#fdf6f6] p-7">
              <div className="flex items-center gap-2">
                <X size={18} className="text-[#b4443c]" />
                <h3 className="font-tactical text-sm font-bold uppercase tracking-[0.12em] text-[#b4443c]">Tends not to fit when</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {BOOK_POOR_FIT.map((t) => (
                  <li key={t} className="flex gap-3 font-body text-sm leading-relaxed text-[#425b78]">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#b4443c]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 10 */}
      <section className="bg-[#0b1f3a] px-5 py-20 text-white sm:px-7 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9bc4ff]">
            <span className="h-px w-7 bg-[#b8892e]" /> Chapter 10
          </div>
          <h2 className="font-display text-3xl font-black leading-tight sm:text-5xl">
            How your agent is paid
          </h2>
          <p className="mx-auto mt-7 max-w-3xl font-body text-lg leading-relaxed text-white/75">
            “You can't judge advice well without knowing how the person giving it gets paid, so
            this guide covers it.”
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body leading-relaxed text-white/60">
            The book explains why a policy designed for cash value usually pays the agent a smaller
            commission per premium dollar, and tells you to ask any agent what they earn on what
            they're proposing. Malik's agency answers that question whenever you ask.
          </p>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="bg-white px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
          <div className="mx-auto w-full max-w-[260px] border border-[#dbe7f5] p-2 shadow-[0_14px_34px_rgba(11,31,58,0.07)] lg:mx-0">
            <img src="/manus-storage/malik-east-portrait_1eb03c6e.jpeg" alt="Malik East" className="aspect-[4/5] w-full object-cover" style={{ objectPosition: "center 26%" }} />
          </div>
          <div>
            <Kicker>The author</Kicker>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0b1f3a] sm:text-4xl">Malik East</h2>
            <p className="mt-2 font-tactical text-xs font-bold uppercase tracking-[0.12em] text-[#2563eb]">
              The Flow · Founder, 7Band Financial Agency · Licensed Life Insurance Agent in Mississippi and Texas
            </p>
            <div className="mt-7 space-y-5 font-body text-lg leading-relaxed text-[#526b86]">
              <p>
                Malik East founded 7Band Financial Agency on a simple standard: people deserve to
                understand the products and strategies that affect their family before anyone asks
                them to make a decision.
              </p>
              <p>
                His story started in 7th grade with a saxophone. Music taught him timing, rhythm,
                and harmony — the same principles that now shape how he explains financial
                decisions.
              </p>
            </div>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 border border-[#91a8c0] bg-white px-6 py-4 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-[#0b1f3a] hover:border-[#2563eb]">
              Read the full profile <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FREE DIGITAL COPY */}
      <section id="digital" className="scroll-mt-24 bg-[#edf5ff] px-5 py-20 sm:px-7 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Kicker>Free digital copy</Kicker>
          <h2 className="font-display text-3xl font-black text-[#0b1f3a] sm:text-5xl">
            Send me the digital copy
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-[#526b86]">
            Name and email, and the download is on the next page. I'll email you the link too, so you have it
            later. No list-building games, no drip campaign.
          </p>
          <div className="mx-auto mt-8 max-w-xl border border-[#dbe7f5] bg-white p-4 text-left sm:p-6">
            <iframe
              src={BOOK_FREE_FORM_URL}
              style={{ width: "100%", height: "491px", border: "none", borderRadius: "8px" }}
              id={`inline-${BOOK_FREE_FORM_ID}`}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="7Band | Free Book - Digital Copy"
              data-height="491"
              data-layout-iframe-id={`inline-${BOOK_FREE_FORM_ID}`}
              data-form-id={BOOK_FREE_FORM_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title="7Band | Free Book - Digital Copy"
            />
          </div>
          <p className="mt-4 font-body text-sm text-[#526b86]">
            One quick "I'm not a robot" check, then the download page.
          </p>
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="bg-white px-5 py-20 sm:px-7 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-black text-[#0b1f3a] sm:text-4xl">Questions the book raises?</h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-[#526b86]">
            Bring them to a free 30-minute strategy session with Malik. Just answers, and an honest look at whether
            this fits you.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center justify-center gap-2 bg-[#0b1f3a] px-8 py-5 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2563eb]">
            Talk with Malik <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* DISCLOSURE */}
      <section className="border-t border-[#dbe7f5] bg-white px-5 py-12 sm:px-7">
        <div className="mx-auto max-w-4xl">
          <div className="font-tactical text-xs font-bold uppercase tracking-[0.12em] text-[#526b86]">
            Important disclosure
          </div>
          <p className="mt-3 font-body text-[13px] leading-relaxed text-[#7b90a8]">
            {BOOK_DISCLOSURE}
          </p>
        </div>
      </section>
    </div>
  );
}

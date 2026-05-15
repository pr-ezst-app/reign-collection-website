import { useEffect, useState, useRef } from "react";
import Icon from "@/components/ui/icon";

const IMPERIAL_IMG = "https://cdn.ezst.app/projects/97422032-7ec2-4719-b449-d78a9c9eb770/files/6c169d44-ebf6-4137-b298-98a4e97560d7.jpg";
const DIVINE_IMG = "https://cdn.ezst.app/projects/97422032-7ec2-4719-b449-d78a9c9eb770/files/a26efd8e-06ca-4ab5-9e22-24674856269c.jpg";
const KING_IMG = "https://cdn.ezst.app/projects/97422032-7ec2-4719-b449-d78a9c9eb770/files/58e7c5de-107e-4beb-9966-b206260899e3.jpg";

const collections = [
  {
    id: "imperial",
    tag: "I",
    name: "Imperial Reign",
    sub: "The Roman Chapter",
    desc: "Forged in the spirit of empire. Robes of conquest, etched with the symbols of fallen republics and eternal dominion. Every stitch a decree.",
    price: "$70.00 USD",
    img: IMPERIAL_IMG,
    deadline: new Date("2025-09-01T00:00:00"),
    theme: "imperial",
    motif: "SPQR · ROME · EMPIRE · CAESAR · GLORY",
    accent: "Laurel. Column. Conquest.",
  },
  {
    id: "divine",
    tag: "II",
    name: "Divine Dominion",
    sub: "The Mythological Chapter",
    desc: "Born where gods and mortals collide. Struck by lightning, crowned by Olympus. Wear the mythology — become the myth.",
    price: "$70.00 USD",
    img: DIVINE_IMG,
    deadline: new Date("2025-10-01T00:00:00"),
    theme: "divine",
    motif: "OLYMPUS · ZEUS · ATHENA · POSEIDON · ODIN",
    accent: "Thunder. Myth. Immortal.",
  },
  {
    id: "king",
    tag: "III",
    name: "King Legacy",
    sub: "The Medieval Chapter",
    desc: "From castle walls to cobblestone courts, this is the armour of legacy. Wear what kings feared and heroes aspired to become.",
    price: "$70.00 USD",
    img: KING_IMG,
    deadline: new Date("2025-11-01T00:00:00"),
    theme: "king",
    motif: "CAMELOT · SOVEREIGN · CREST · CROWN · CHIVALRY",
    accent: "Crown. Sword. Legacy.",
  },
];

function useCountdown(target: Date) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    function update() {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) { setTime({ d: 0, h: 0, m: 0, s: 0 }); return; }
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

function CountdownBox({ target }: { target: Date }) {
  const { d, h, m, s } = useCountdown(target);
  return (
    <div className="flex gap-1 mt-4">
      {([["d", d], ["hr", h], ["min", m], ["sec", s]] as [string, number][]).map(([label, val]) => (
        <div key={label} className="countdown-box">
          <div className="num">{String(val).padStart(2, "0")}</div>
          <div className="label">{label}</div>
        </div>
      ))}
    </div>
  );
}

function ImperialParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute font-cinzel opacity-0"
          style={{
            color: "var(--gold)",
            left: `${15 + i * 14}%`,
            bottom: "10%",
            animation: `particle-rise ${3 + i * 0.5}s ease-out ${i * 0.7}s infinite`,
            fontSize: "0.55rem",
            letterSpacing: "0.2em",
          }}
        >
          {["✦", "⚔", "◈", "✦", "I", "✦"][i]}
        </div>
      ))}
    </div>
  );
}

function DivineParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            color: "var(--gold)",
            left: `${10 + i * 18}%`,
            top: `${20 + (i % 2) * 30}%`,
            animation: `divine-glow ${2 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
            fontSize: "1rem",
            opacity: 0.4,
          }}
        >
          ⚡
        </div>
      ))}
    </div>
  );
}

function KingParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            color: "var(--gold)",
            right: `${5 + i * 8}%`,
            top: `${10 + i * 15}%`,
            opacity: 0.15 + i * 0.05,
            fontSize: `${0.8 + i * 0.2}rem`,
            animation: `float-slow ${4 + i}s ease-in-out ${i * 1.2}s infinite`,
          }}
        >
          ♛
        </div>
      ))}
    </div>
  );
}

function CollectionCard({ col, index }: { col: typeof collections[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="collection-card bg-white border border-[#e8e8e8] overflow-hidden relative"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(60px) scale(0.96)",
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
      }}
    >
      {col.theme === "imperial" && <ImperialParticles />}
      {col.theme === "divine" && <DivineParticles />}
      {col.theme === "king" && <KingParticles />}

      <div className="relative overflow-hidden bg-[#f5f5f5]" style={{ height: 380 }}>
        <img
          src={col.img}
          alt={col.name}
          className="card-img w-full h-full object-cover"
        />
        <div className="absolute top-5 left-5">
          <span className="collection-tag">{col.tag}</span>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 px-4 py-2 text-center"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
            fontFamily: "'Cinzel', serif",
            fontSize: "0.45rem",
            letterSpacing: "0.3em",
            color: "rgba(201,168,76,0.9)",
          }}
        >
          {col.motif}
        </div>
      </div>

      <div className="p-8 relative">
        <div className="section-label mb-2">{col.sub}</div>
        <h3
          className="font-cinzel text-2xl font-bold text-[#0a0a0a] mb-1"
          style={col.theme === "divine" ? { animation: "divine-glow 3s ease-in-out infinite" } : {}}
        >
          {col.name}
        </h3>
        <div className="h-px mb-4" style={{ background: "linear-gradient(90deg, var(--gold), transparent)", marginTop: 12 }} />
        <p className="font-cormorant text-base text-[#555] leading-relaxed mb-3" style={{ fontSize: "1.05rem" }}>
          {col.desc}
        </p>
        <div className="font-cormorant italic text-xs text-[#aaa] mb-5" style={{ letterSpacing: "0.1em" }}>
          {col.accent}
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="font-cinzel text-xl font-bold text-[#0a0a0a]">{col.price}</span>
          <span className="section-label" style={{ color: "#aaa" }}>Pre-Order</span>
        </div>

        <div className="mb-6">
          <div className="section-label mb-1" style={{ fontSize: "0.55rem", color: "#aaa" }}>Pre-order closes in</div>
          <CountdownBox target={col.deadline} />
        </div>

        <button className="btn-preorder w-full justify-center">
          <span>Pre-Order Now</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}

function HeroLetterReveal() {
  const letters = "REIGN".split("");
  return (
    <div className="flex items-center justify-center overflow-hidden" style={{ gap: "clamp(4px, 1vw, 16px)" }}>
      {letters.map((l, i) => (
        <span
          key={i}
          className="font-cinzel font-black text-[#0a0a0a] leading-none inline-block"
          style={{
            fontSize: "clamp(4rem, 14vw, 11rem)",
            animation: `reveal-up 0.9s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.08}s both`,
          }}
        >
          {l}
        </span>
      ))}
    </div>
  );
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="min-h-screen bg-white grain relative">

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid #eee" : "none",
          padding: scrolled ? "16px 48px" : "28px 48px",
        }}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="font-cinzel text-sm font-bold tracking-[0.3em] text-[#0a0a0a]">REIGN</div>
          <div className="hidden md:flex items-center gap-8">
            {["Collections", "Imperial", "Divine", "Legacy", "Pre-Order"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
          </div>
          <div className="font-cinzel text-xs tracking-[0.2em] hidden md:block" style={{ color: "var(--gold)" }}>
            $70 · Free Shipping
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-[#eee] px-6 py-4 flex flex-col gap-4">
            {["Collections", "Pre-Order"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link" onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
        style={{ background: "white" }}
      >
        <div className="hero-orb w-[600px] h-[600px] bg-[#C9A84C]" style={{ top: "-10%", right: "-10%", animationDelay: "0s" }} />
        <div className="hero-orb w-[400px] h-[400px] bg-[#0a0a0a]" style={{ bottom: "5%", left: "-8%", animationDelay: "3s" }} />

        <div
          className="absolute"
          style={{
            width: 500, height: 500,
            border: "1px solid rgba(201,168,76,0.1)",
            borderRadius: "50%",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "rotate-slow 20s linear infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            width: 340, height: 340,
            border: "1px solid rgba(201,168,76,0.07)",
            borderRadius: "50%",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "rotate-slow 30s linear infinite reverse",
          }}
        />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div
            className="section-label mb-8 block"
            style={{ animation: "reveal-fade 1.2s ease 0.2s both" }}
          >
            Premium Minimalist Clothing · Est. 2024
          </div>

          <HeroLetterReveal />

          <div
            className="mt-4 font-cormorant italic text-[#555] tracking-wide"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.6rem)", animation: "reveal-up 0.9s cubic-bezier(0.16,1,0.3,1) 0.6s both" }}
          >
            I came. I saw. I conquered.
          </div>

          <div
            className="mx-auto mt-6 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
              animation: "line-expand 1.5s ease 1s both",
              maxWidth: 300,
            }}
          />

          <p
            className="mt-8 font-montserrat text-sm text-[#777] uppercase"
            style={{ animation: "reveal-fade 1s ease 1.2s both", letterSpacing: "0.35em" }}
          >
            Built for Dominion
          </p>

          <div
            className="mt-14 flex flex-col items-center gap-3"
            style={{ animation: "reveal-fade 1s ease 1.5s both" }}
          >
            <a href="#collections" className="btn-preorder animate-pulse-gold">
              <span>Explore Collections</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-10 bg-[#0a0a0a]" style={{ animation: "float-slow 2s ease-in-out infinite 2s" }} />
          <span className="section-label" style={{ fontSize: "0.5rem" }}>Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="py-4 bg-[#0a0a0a] overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, ri) => (
            <span key={ri} className="flex items-center">
              {["BUILT FOR DOMINION", "IMPERIAL REIGN", "DIVINE DOMINION", "KING LEGACY", "PRE-ORDER NOW", "$70 USD", "LIMITED EDITION"].map((t, i) => (
                <span key={i} className="font-cinzel mx-8" style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  color: i % 3 === 0 ? "var(--gold)" : "rgba(255,255,255,0.5)"
                }}>
                  {t} <span style={{ color: "var(--gold)", opacity: 0.5 }}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* COLLECTIONS */}
      <section id="collections" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="section-label mb-4">The Collections</div>
            <h2 className="font-cinzel font-black text-[#0a0a0a] leading-tight" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
              Three Eras.<br />One Dominion.
            </h2>
            <div className="gold-divider mt-6" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((col, i) => (
              <CollectionCard key={col.id} col={col} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="py-32 px-6 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <div className="hero-orb w-[500px] h-[500px] bg-[#C9A84C]" style={{ top: "-20%", right: "-10%", opacity: 0.04 }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="section-label mb-6" style={{ color: "var(--gold)" }}>The Manifesto</div>
          <blockquote
            className="font-cormorant italic font-light leading-relaxed mb-8"
            style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)", color: "rgba(255,255,255,0.92)" }}
          >
            "We don't follow trends.<br />
            <span style={{ color: "var(--gold)" }}>We inherit legacies."</span>
          </blockquote>
          <div className="gold-divider mb-8" />
          <p className="font-montserrat text-xs tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
            Reign is not a brand. It is a declaration.
          </p>
        </div>
      </section>

      {/* WHY REIGN */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="section-label mb-4">Why Reign</div>
            <h2 className="font-cinzel text-3xl md:text-4xl font-black text-[#0a0a0a]">Crafted for the Few</h2>
            <div className="gold-divider mt-6" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: "Gem", title: "Premium Quality", desc: "400GSM heavyweight cotton. Every thread chosen with the precision of a craftsman." },
              { icon: "Shield", title: "Limited Editions", desc: "No restocks. Once the pre-order closes, the collection is sealed forever." },
              { icon: "Crown", title: "Wear the Legacy", desc: "Each piece carries meaning — rooted in history, mythology, and medieval glory." },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div
                  className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-[#e8e8e8]"
                  style={{ transition: "border-color 0.3s" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "#e8e8e8")}
                >
                  <Icon name={item.icon} size={24} style={{ color: "var(--gold)" }} />
                </div>
                <h3 className="font-cinzel text-lg font-bold text-[#0a0a0a] mb-3">{item.title}</h3>
                <p className="font-cormorant text-[#777] leading-relaxed" style={{ fontSize: "1.05rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREORDER CTA */}
      <section id="pre-order" className="py-32 px-6 bg-[#f9f9f9] relative overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)"
        }} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="section-label mb-6">Limited Pre-Order</div>
          <h2 className="font-cinzel font-black text-[#0a0a0a] leading-tight mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Claim Your Place<br />
            <span style={{ color: "var(--gold)" }}>in History.</span>
          </h2>
          <p className="font-cormorant text-[#666] leading-relaxed mb-8" style={{ fontSize: "1.15rem" }}>
            Three collections. Three eras. All $70 USD. Pre-orders open now — and close when the countdown hits zero. After that, these hoodies are gone forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#collections" className="btn-preorder">
              <span>Pre-Order All Collections</span>
              <span>→</span>
            </a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <Icon name="Package" size={14} style={{ color: "var(--gold)" }} />
              <span className="font-montserrat text-xs text-[#aaa] tracking-wider">Free Worldwide Shipping</span>
            </div>
            <div className="w-px h-4 bg-[#ddd]" />
            <div className="flex items-center gap-2">
              <Icon name="Lock" size={14} style={{ color: "var(--gold)" }} />
              <span className="font-montserrat text-xs text-[#aaa] tracking-wider">Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0a0a] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <div className="font-cinzel text-2xl font-black tracking-[0.3em] text-white mb-1">REIGN</div>
              <div className="font-cormorant italic text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Built for Dominion</div>
            </div>
            <div className="flex gap-8">
              {["Collections", "Pre-Order", "Shipping", "Contact"].map((l) => (
                <a key={l} href="#" className="nav-link" style={{ color: "rgba(255,255,255,0.4)" }}>{l}</a>
              ))}
            </div>
            <div className="flex gap-4">
              {[
                { label: "Instagram", icon: "Instagram" },
                { label: "Twitter", icon: "Twitter" },
                { label: "Youtube", icon: "Youtube" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 border flex items-center justify-center"
                  style={{ borderColor: "rgba(255,255,255,0.1)", transition: "border-color 0.3s" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                >
                  <Icon name={icon} size={14} style={{ color: "rgba(255,255,255,0.5)" }} />
                </a>
              ))}
            </div>
          </div>
          <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-montserrat text-[0.6rem] tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>
              © 2024 Reign. All rights reserved.
            </p>
            <p className="font-cinzel text-[0.55rem] tracking-[0.3em]" style={{ color: "rgba(201,168,76,0.5)" }}>
              I CAME · I SAW · I CONQUERED
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

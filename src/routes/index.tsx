import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  CirclePlay,
  Facebook,
  Instagram,
  Leaf,
  Menu,
  Music2,
  Search,
  X,
  Youtube,
} from "lucide-react";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

import bottle from "../assets/coca-cola-bottle.png";
import originalCan from "../assets/redCoca.png";
import zeroCan from "../assets/blackCoke.png";
import dietCan from "../assets/whiteCoke.png";
import spriteCan from "../assets/sprite.png";
import fantaCan from "../assets/fanta.png";
import originalBackground from "../assets/products/original-bg.jpg";
import zeroBackground from "../assets/products/zero-bg.jpg";
import dietBackground from "../assets/products/diet-bg.jpg";
import spriteBackground from "../assets/products/sprite-bg.jpg";
import fantaBackground from "../assets/products/fanta-bg.jpg";
import productsSectionBackground from "../assets/products-section-bg.jpg";
import heroScene from "../assets/hero-ice-mountains.jpg";
import heritageScene from "../assets/heritage-collage.jpg";
import friendsScene from "../assets/friends-sunset.jpg";
import musicEvents from "../assets/experience-music-events.jpg";
import foodTogetherness from "../assets/experience-food-togetherness.jpg";
import adventures from "../assets/experience-adventures.jpg";
import happierPlanet from "../assets/experience-happier-planet.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coca-Cola — Refresh a Brighter Tomorrow" },
      { name: "description", content: "The timeless taste, the story, and the moments that bring us together." },
      { property: "og:title", content: "Coca-Cola — Refresh a Brighter Tomorrow" },
      { property: "og:description", content: "The timeless taste, the story, and the moments that bring us together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CocaColaPage,
});

const products = [
  { name: "Coca-Cola", subtitle: "Original Taste", note: "The iconic taste loved worldwide.", tone: "product-red", image: originalCan, background: originalBackground },
  { name: "Coca-Cola", subtitle: "Zero Sugar", note: "All the taste. Zero sugar.", tone: "product-black", image: zeroCan, background: zeroBackground },
  { name: "Diet Coke", subtitle: "", note: "Same great taste. A lighter choice.", tone: "product-silver", image: dietCan, background: dietBackground },
  { name: "Sprite", subtitle: "", note: "Crisp, clear refreshment.", tone: "product-green", image: spriteCan, background: spriteBackground },
  { name: "Fanta", subtitle: "", note: "Bold flavours for brighter moments.", tone: "product-orange", image: fantaCan, background: fantaBackground },
];

const timeline = [
  ["1886", "A legendary recipe is born in Atlanta."],
  ["1920s", "Spreading happiness across the world."],
  ["1950s", "More than a drink — a global icon."],
  ["Today", "Still bringing people closer, everywhere."],
];

function BrandButton({ children, type = "button", href }: { children: ReactNode; type?: "button" | "submit"; href?: string }) {
  if (href) return <a href={href} className="brand-button">{children}<ArrowRight size={17} aria-hidden="true" /></a>;
  return <button type={type} className="brand-button">{children}<ArrowRight size={17} aria-hidden="true" /></button>;
}

function Wordmark({ dark = false }: { dark?: boolean }) {
  return <a href="#home" className={dark ? "wordmark wordmark-dark" : "wordmark"} aria-label="Coca-Cola home">Coca-Cola</a>;
}

function CocaColaPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetProgress = 0;
    let currentProgress = 0;
    let targetFade = 0;
    let currentFade = 0;
    let frame = 0;
    let lastTime = 0;

    const smoothStep = (value: number) => value * value * (3 - 2 * value);
    const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

    type Point = { y: number; x: number; scale: number; rotate: number };
    let points: Point[] = [];
    let starts: number[] = [];
    let lastHeight = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const mobile = vw < 768;
      const top = (sel: string) => {
        const el = document.querySelector<HTMLElement>(sel);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      };
      const story = top("#story");
      const productsHeading = top(".products-heading");
      const experiences = top("#experiences");
      points = [
        { y: vh * (mobile ? 0.18 : 0.12), x: 0, scale: mobile ? 0.76 : 0.9, rotate: 0 },
        { y: story + vh * 0.12, x: mobile ? -vw * 0.05 : -vw * 0.06, scale: mobile ? 0.8 : 0.95, rotate: -6 },
        { y: productsHeading - vh * 0.02, x: mobile ? vw * 0.06 : vw * 0.08, scale: mobile ? 0.8 : 0.95, rotate: -45 },
        { y: experiences + vh * 0.1, x: mobile ? vw * 0.04 : vw * 0.06, scale: mobile ? 0.78 : 0.9, rotate: 0 },
      ];
      // scroll positions at which each waypoint is reached; the final one is
      // clamped to the maximum scroll so the bottle can always settle upright
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      starts = [0, story - vh * 0.1, productsHeading - vh * 0.25, Math.min(experiences, maxScroll)];
      lastHeight = document.documentElement.scrollHeight;
    };

    const paintBottle = () => {
      if (!bottleRef.current || points.length < 2) return;
      const s = currentProgress;
      let i = 1;
      while (i < starts.length - 1 && s > (starts[i] ?? 0)) i++;
      const a = points[i - 1], b = points[i];
      if (!a || !b) return;
      const s0 = starts[i - 1] ?? 0, s1 = starts[i] ?? 0;
      const span = Math.max(s1 - s0, 1);
      const t = smoothStep(Math.min(Math.max((s - s0) / span, 0), 1));
      const x = mix(a.x, b.x, t);
      const y = mix(a.y, b.y, t);
      const scale = mix(a.scale, b.scale, t);
      const rotate = mix(a.rotate, b.rotate, t);
      bottleRef.current.style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rotate}deg) scale(${scale})`;
      bottleRef.current.style.opacity = "1";
    };

    const animate = (time: number) => {
      const delta = Math.min(time - (lastTime || time), 48);
      lastTime = time;
      const ease = 1 - Math.exp(-delta / 140);
      currentProgress += (targetProgress - currentProgress) * ease;
      if (Math.abs(targetProgress - currentProgress) < 0.5) {
        currentProgress = targetProgress;
        frame = 0;
        lastTime = 0;
        paintBottle();
        return;
      }
      paintBottle();
      frame = requestAnimationFrame(animate);
    };

    const backgrounds = Array.from(
      document.querySelectorAll<HTMLElement>(".scene-image, .products-atmosphere"),
    );
    const paintBackgrounds = () => {
      const vh = window.innerHeight;
      for (const bg of backgrounds) {
        const section = bg.parentElement;
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        const base = bg.classList.contains("products-atmosphere") ? 1.02 : 1;
        const scale = reducedMotion.matches ? base : base + progress * 0.22;
        bg.style.transform = `scale(${scale})`;
      }
    };

    const updateBottle = (event?: Event) => {
      paintBackgrounds();
      if (!bottleRef.current) return;
      const height = document.documentElement.scrollHeight;
      if (!points.length || event?.type === "resize" || height !== lastHeight) measure();
      targetProgress = Math.min(window.scrollY, starts[starts.length - 1] ?? 0);
      if (reducedMotion.matches) {
        currentProgress = targetProgress;
        paintBottle();
      } else if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    };
    void targetFade; void currentFade;
    window.addEventListener("load", () => { measure(); updateBottle(); });
    updateBottle();
    window.addEventListener("scroll", updateBottle, { passive: true });
    window.addEventListener("resize", updateBottle);
    reducedMotion.addEventListener("change", updateBottle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateBottle);
      window.removeEventListener("resize", updateBottle);
      reducedMotion.removeEventListener("change", updateBottle);
    };
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div ref={pageRef} className="site-shell">
      <header className="site-header">
        <Wordmark />
        <nav className={menuOpen ? "main-nav main-nav-open" : "main-nav"} aria-label="Main navigation">
          {[["Home", "home"], ["Our Story", "story"], ["Products", "products"], ["Experiences", "experiences"], ["Contact Us", "contact"]].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button search-button" aria-label="Search products" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}><Search size={18} /></button>
          <a className="nav-cta" href="#products">Taste the Magic <ArrowRight size={16} /></a>
          <button className="icon-button menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <div className="travel-bottle" aria-hidden="true">
        <img ref={bottleRef} src={bottle} alt="" width={768} height={1536} />
      </div>

      <main>
        <section id="home" className="hero-section">
          <img className="scene-image" src={heroScene} alt="Snowy mountains and ice at sunset" width={1920} height={1088} />
          <div className="scene-shade" />
          <div className="hero-copy section-inner">
            <p className="eyebrow light">Same great taste</p>
            <h1>Refresh<br />a Brighter<br />Tomorrow</h1>
            <p className="intro light">More Moments. More Happiness.<br />Always Coca-Cola.</p>
            <BrandButton href="#products">Taste the Feeling</BrandButton>
            <a className="watch-link" href="#story"><CirclePlay size={38} /> Watch Our Story</a>
          </div>
          <div className="hero-values"><span>◎ &nbsp; Real Taste</span><span>◉ &nbsp; Real Moments</span><span>✦ &nbsp; A Brighter Tomorrow</span></div>
          <a href="#story" className="scroll-cue" aria-label="Scroll to our story"><ChevronDown /></a>
        </section>

        <section id="story" className="story-section">
          <img className="scene-image heritage-image" src={heritageScene} alt="A vintage story collage" width={1920} height={1280} loading="lazy" />
          <div className="story-grid section-inner">
            <div className="story-copy">
              <p className="eyebrow">↗ &nbsp; Our story</p>
              <h2>A Taste<br />That Brings<br />Us Closer</h2>
              <p>Since 1886, Coca-Cola has been more than a drink. It’s a symbol of togetherness, optimism and the simple joy of life.</p>
              <p>From a small pharmacy in Atlanta to tables around the world, our story has always been about people — and the moments that bring us closer.</p>
              <BrandButton href="#experiences">Explore Our Story</BrandButton>
            </div>
            <div className="timeline">
              {timeline.map(([year, text], index) => <div className="timeline-row" key={year}><span className="timeline-dot">{index + 1}</span><div><strong>{year}</strong><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section id="products" className="products-section">
          <img className="products-atmosphere" src={productsSectionBackground} alt="" width={1536} height={1024} loading="lazy" />
          <div className="products-vignette" aria-hidden="true" />
          <div className="products-heading section-inner">
            <div><p className="eyebrow light">✦ &nbsp; Our products</p><h2>The Same<br />Great Taste<br />For Every You</h2><p>No matter the moment, there’s a Coca-Cola for it. Discover our range of refreshing drinks, made to add a little more joy to your everyday.</p></div>
          </div>
          <div className="product-row section-inner">
            {products.map((product) => (
              <article className={`product-card ${product.tone}`} key={`${product.name}-${product.subtitle}`}>
                <img className="product-background" src={product.background} alt="" width={1024} height={1280} loading="lazy" />
                <img className="can-image" src={product.image} alt={`${product.name} ${product.subtitle}`.trim() + " can"} width={272} height={520} loading="lazy" />
                <h3>{product.name}</h3><strong>{product.subtitle}</strong><p>{product.note}</p><a href="#contact" aria-label={`Discover ${product.name}`}><ArrowRight size={17} /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="experiences" className="experiences-section">
          <img className="scene-image" src={friendsScene} alt="Friends enjoying a sunset together" width={1920} height={1280} loading="lazy" />
          <div className="experience-copy section-inner"><p className="eyebrow light">Experiences</p><h2><span>Real People.</span> <span>Real Moments.</span> <span>More Happy Days.</span></h2><p>From shared meals to spontaneous adventures, Coca-Cola turns everyday moments into extraordinary memories.</p><BrandButton href="#contact">See the Experiences</BrandButton></div>
          <div className="experience-cards section-inner">
            {[
              { label: "Music & Events", icon: <Music2 />, image: musicEvents },
              { label: "Food & Togetherness", icon: <span>✦</span>, image: foodTogetherness },
              { label: "Adventures", icon: <span>▲</span>, image: adventures },
              { label: "A Happier Planet", icon: <Leaf />, image: happierPlanet },
            ].map((item) => <a href="#contact" className="experience-card" key={item.label}><img className="experience-photo" src={item.image} alt="" width={1200} height={800} loading="lazy" /><span>{item.icon}</span><strong>{item.label}</strong><ArrowRight size={16} /></a>)}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-inner section-inner">
            <div className="contact-copy"><p className="eyebrow">Contact us</p><h2>Let’s Stay<br />Connected</h2><p>We’d love to hear from you. Whether you have a question, a suggestion, or just want to share a Coca-Cola moment — we’re all ears.</p><div className="socials"><a href="https://www.facebook.com/CocaColaUnitedStates" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a><a href="https://www.instagram.com/cocacola" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a><a href="https://x.com/CocaCola" target="_blank" rel="noopener noreferrer" aria-label="X">𝕏</a><a href="https://www.youtube.com/cocacola" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube /></a><a href="https://www.tiktok.com/@cocacola" target="_blank" rel="noopener noreferrer" aria-label="TikTok">♪</a></div></div>
            <form className="contact-form" onSubmit={submit}><div className="form-row"><input required aria-label="Your name" placeholder="Your Name" /><input required type="email" aria-label="Your email" placeholder="Your Email" /></div><select defaultValue="" aria-label="Subject" required><option value="" disabled>Subject</option><option>Product question</option><option>Share a moment</option><option>General enquiry</option></select><textarea required aria-label="Your message" placeholder="Your Message" rows={4} /><BrandButton type="submit">{sent ? "Message Sent" : "Send Message"}</BrandButton></form>
            <div className="contact-mark"><Wordmark dark /><p className="script">A Brighter<br />Together World</p></div>
          </div>
        </section>
      </main>

      <footer><Wordmark /><nav><a href="#home">Home</a><a href="#story">Our Story</a><a href="#products">Products</a><a href="#experiences">Experiences</a><a href="#contact">Contact Us</a></nav><p>Privacy Policy &nbsp;&nbsp; Terms of Use &nbsp;&nbsp; © 2026 The Coca-Cola Company</p></footer>
    </div>
  );
}
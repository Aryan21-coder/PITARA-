
import { useState } from "react";
import {
  Menu,
  X,
  Flower2,
  Heart,
  Mail,
  Play,
  Pause,
  Mic2,
  Edit3,
  QrCode,
  BookOpen,
  Sparkles,
  ArrowRight,
  LayoutDashboard,
  ShoppingBag,
  Store,
  Gift,
  UserRound,
  ChevronDown,
} from "lucide-react";

import "../styles/App.css";

// ==========================================
// PITARA HOMEPAGE IMAGE ASSETS
// All images are stored in frontend/public/
// ==========================================

const images = {
  // Main homepage hero section
  couple: "/hero.jpeg",

  // Digital bouquet section
  bouquet: "/flowers_cover.jpeg",

  // Love letter section
  letter: "/letters.jpeg",

  // Photo memories section
  memories: "/photo-memories.png",

  // Voice messages section
  voice: "/voice.jpeg",

  // Our story / brand section
  story: "/hero.jpeg",

  // Pitara logo
  logo: "/pitara-logo.png",
};

// Add the real store URLs here when they are ready.
const LAKSHMI_SHRUNGAR_URL = "";
const TRIVARA_YASH_STORE_URL = "";

const gifts = [
  {
    title: "Digital Bouquets",
    text: "Flowers that carry more meaning.",
    image: images.bouquet,
    tone: "white",
  },
  {
    title: "Love Letters",
    text: "Words somewhere they'll always find them.",
    image: images.letter,
    tone: "beige",
  },
  {
    title: "Photo Memories",
    text: "Favorite moments in one little place.",
    image: images.memories,
    tone: "blush",
  },
  {
    title: "Voice Notes",
    text: "Hear the feeling behind your words.",
    image: images.voice,
    tone: "white",
  },
];

const steps = [
  {
    icon: Edit3,
    number: "01",
    title: "Create",
    text: "Make something personal with little details.",
  },
  {
    icon: QrCode,
    number: "02",
    title: "Send",
    text: "Share via a simple QR code or link.",
  },
  {
    icon: Mail,
    number: "03",
    title: "Open",
    text: "They scan, open, and experience it.",
  },
  {
    icon: BookOpen,
    number: "04",
    title: "Keep",
    text: "A memory they can revisit anytime.",
  },
];

function App({ onOpenBouquet, onOpenTypewriterLoveLetter, onOpenLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  const closeMenu = () => setMenuOpen(false);

const openGift = () => {
  closeMenu();

  if (onOpenBouquet) {
    onOpenBouquet();
  }
};

  const scrollToSection = (section, navName) => {
    setActiveNav(navName);
    closeMenu();

    if (section === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

const openTypewriterLoveLetter = () => {
  closeMenu();

  if (onOpenTypewriterLoveLetter) {
    onOpenTypewriterLoveLetter();
  }
};

  const openStore = (url, storeName) => {
    if (!url) {
      window.alert(`${storeName} website URL has not been added yet.`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

const openLogin = () => {
  closeMenu();
  onOpenLogin?.();
};

  return (
    <div className="site-shell" id="top">

      {/* HEADER */}
      <header className="site-header">
        <div className="nav-wrap">

          <button
            className="brand"
            onClick={() => scrollToSection("top", "home")}
            aria-label="Pitara home"
          >
            pitara<span>.</span>
          </button>

          <nav className="desktop-nav">
            <button onClick={() => scrollToSection("top", "home")}>
              Home
            </button>

            <button onClick={() => scrollToSection("explore-gifts", "explore")}>
              Explore Gifts
            </button>

            <button onClick={() => scrollToSection("how-it-works", "how")}>
              How It Works
            </button>

            <button onClick={() => scrollToSection("our-story", "story")}>
              Our Story
            </button>
          </nav>

          <div className="nav-actions">
            <button className="button button-small" onClick={openGift}>
              Create a Gift <Heart size={15} />
            </button>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav">
            <button onClick={() => scrollToSection("top", "home")}>
              Home
            </button>

            <button onClick={() => scrollToSection("explore-gifts", "explore")}>
              Explore Gifts
            </button>

            <button onClick={() => scrollToSection("how-it-works", "how")}>
              How It Works
            </button>

            <button onClick={() => scrollToSection("our-story", "story")}>
              Our Story
            </button>

            <button className="button" onClick={openGift}>
              Create Your Surprise
            </button>
          </nav>
        )}
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section-pad">

          <div className="hero-copy">
            <div className="hero-label">
              <span className="label-line" />
              A LITTLE SOMETHING, JUST FOR THEM
              <span className="label-line" />
            </div>

            <h1>
              Make the little thing
              <span> last a little longer.</span>
            </h1>

            <p className="hero-description">
              Some feelings deserve more than an ordinary message.
              Create a personal surprise filled with words, flowers,
              pictures, and memories they'll want to keep.
            </p>

            <div className="hero-actions">
              <button className="button" onClick={openGift}>
                Create Your Surprise
                <Heart size={17} />
              </button>

              <button
                className="text-link"
                onClick={() => scrollToSection("how-it-works", "how")}
              >
                Discover how it works
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="hero-bottom-note">
              <div className="tiny-hearts">
                <Heart size={15} fill="currentColor" />
                <Heart size={12} fill="currentColor" />
                <Heart size={9} fill="currentColor" />
              </div>
              <span>Made with love, meant to be remembered.</span>
            </div>
          </div>

          {/* VISUAL GIFT COLLAGE */}
          <div className="keepsake-board">

            <div className="floating-heart heart-one">â™¥</div>
            <div className="floating-heart heart-two">â™¥</div>
            <div className="floating-star star-one">âœ¦</div>
            <div className="floating-star star-two">âœ§</div>

            <article className="gift-note">
              <div className="note-top">
                <span className="eyebrow">A LITTLE KEEPSAKE</span>
                <Flower2 size={20} />
              </div>

              <p className="script-note">For You</p>
              <p className="note-caption">
                Our favorite Sundays & unsaid things.
              </p>

              <div className="note-decoration">â™¡</div>
            </article>

            <article className="photo-card">
              <img
                src={images.couple}
                alt="Romantic couple memory"
              />

              <div className="photo-meta">
                <span>A memory to keep</span>
                <Heart size={16} fill="currentColor" />
              </div>
            </article>

            <article className="letter-card">
              <div className="letter-heading">
                <h2>My dearest,</h2>
                <Mail size={18} />
              </div>

              <p>
                I still keep the little memories of us.
                Thank you for making ordinary mornings
                feel like home.
              </p>

              <span className="signature">Yours, always â™¡</span>
            </article>

            <article className={`voice-card ${playing ? "is-playing" : ""}`}>
              <div className="voice-info">
                <button
                  className="play-button"
                  onClick={() => setPlaying(!playing)}
                  aria-label={playing ? "Pause voice note preview" : "Play voice note preview"}
                >
                  {playing ? (
                    <Pause size={16} fill="currentColor" />
                  ) : (
                    <Play size={16} fill="currentColor" />
                  )}
                </button>

                <div>
                  <strong>Voice Note</strong>
                  <span>0:42 Â· "Before you wake up"</span>
                </div>
              </div>

              <div className="waveform" aria-hidden="true">
                {[8, 16, 11, 21, 13, 7, 17, 10, 20, 12, 6, 15].map(
                  (height, index) => (
                    <i
                      key={index}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${index * 0.07}s`,
                      }}
                    />
                  )
                )}
              </div>
            </article>

          </div>
        </section>

        {/* SMALL PROMISE STRIP */}
        <section className="promise-strip">
          <div><Heart size={17} /> Made for your favourite person</div>
          <span className="promise-dot">âœ¦</span>
          <div><Sparkles size={17} /> Little surprises, big feelings</div>
          <span className="promise-dot">âœ¦</span>
          <div><Gift size={17} /> Memories worth keeping</div>
        </section>

        {/* GIFTS */}
        <section className="gift-section section-pad" id="explore-gifts">

          <div className="section-heading">
            <p className="eyebrow">A BOX FULL OF LOVE</p>
            <h2>A gift for every kind of feeling<span>.</span></h2>
            <p>
              Turn your feelings into something they can open,
              experience, and treasure.
            </p>
          </div>

          <div className="gift-grid">
            {gifts.map((gift) => (
             <button
  className={`gift-category ${gift.tone}`}
  key={gift.title}
  onClick={
    gift.title === "Love Letters"
      ? openTypewriterLoveLetter
      : openGift
  }
>
                <div className="gift-image">
                  <img src={gift.image} alt={gift.title} />
                  <div className="gift-image-overlay">
                    <span>Explore Gift <ArrowRight size={16} /></span>
                  </div>
                </div>

                <div className="gift-card-copy">
                  <div>
                    <h3>{gift.title}</h3>
                    <p>{gift.text}</p>
                  </div>
                  <span className="gift-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <button className="all-gifts-link" onClick={openGift}>
            Explore all surprises <ArrowRight size={17} />
          </button>

        </section>

        {/* HOW IT WORKS */}
        <section className="how-section section-pad" id="how-it-works">

          <div className="section-heading">
            <p className="eyebrow">THOUGHTFUL, FROM START TO FINISH</p>
            <h2>Four little steps<span>.</span></h2>
            <p>
              Creating a memorable surprise is easier than you think.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map(({ icon: Icon, number, title, text }) => (
              <article className="step-card" key={number}>
                <div className="step-icon">
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

        </section>

        {/* STORY */}
        <section className="story-section section-pad" id="our-story">

          <div className="story-image">
            <img
              src={images.story}
              alt="A collection of personal memories and handwritten notes"
            />
            <div className="story-image-caption">
              <Heart size={16} fill="currentColor" />
              Every little moment matters.
            </div>
          </div>

          <div className="story-copy">
            <p className="eyebrow">KEPT FOR QUIET EVENINGS</p>
            <p className="script-note story-script">For two</p>

            <h2>Some things are too lovely to lose.</h2>

            <p>
              Messages disappear in conversations. Photos get buried
              in galleries. Pitara helps you turn ordinary feelings
              into personal surprises worth keeping.
            </p>

            <button className="text-link" onClick={openGift}>
              Make Something Meaningful
              <ArrowRight size={16} />
            </button>
          </div>

        </section>

        {/* FINAL CTA */}
        <section className="final-cta section-pad" id="create-surprise">

          <div className="cta-decoration cta-decoration-one">âœ§</div>
          <div className="cta-decoration cta-decoration-two">â™¡</div>

          <div className="cta-icon">
            <Gift size={28} strokeWidth={1.3} />
          </div>

          <p className="eyebrow">A LITTLE MOMENT, MADE PERSONAL</p>

          <h2>Someone deserves a little surprise today.</h2>

          <p>
            Start with a feeling. We'll help you turn it into
            something unforgettable.
          </p>

          <button className="button button-dark" onClick={openGift}>
            Create Your First Surprise
            <Heart size={16} />
          </button>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <button
              className="brand"
              onClick={() => scrollToSection("top", "home")}
            >
              pitara<span>.</span>
            </button>

            <p>A little world of thoughtful surprises.</p>
          </div>

          {/* FOOTER NAVIGATION */}
          <nav className="footer-navigation" aria-label="Footer navigation">

            <div className="footer-link-group">
              <h3>Explore</h3>

              <button
                type="button"
                onClick={() => scrollToSection("top", "home")}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("how-it-works", "how")}
              >
                How It Works
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("explore-gifts", "explore")}
              >
                Explore Gifts
              </button>

              <a href="/about.html">About Us</a>
            </div>

            <div className="footer-link-group">
              <h3>Support</h3>

              <a href="/contact.html">Contact Us</a>

              <button
                type="button"
                onClick={openLogin}
              >
                My Account
              </button>
            </div>

            <div className="footer-link-group">
              <h3>Legal</h3>

              <a href="/privacy-policy.html">
                Privacy Policy
              </a>

              <a href="/terms-and-conditions.html">
                Terms & Conditions
              </a>
            </div>

          </nav>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <span>© 2026 PITARA. All rights reserved.</span>
          <span>Little things, deeply felt. ♡</span>
        </div>
      </footer>

      {/* FIXED BOTTOM NAVIGATION */}
      <nav className="bottom-nav" aria-label="Primary navigation">
        <button
          className={activeNav === "home" ? "active" : ""}
          onClick={() => scrollToSection("top", "home")}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button
          className="bottom-store-button"
          onClick={() => openStore(LAKSHMI_SHRUNGAR_URL, "Lakshmi Shrungar")}
        >
          <ShoppingBag size={20} />
          <span className="bottom-nav-label">Lakshmi Shrungar</span>
        </button>

        <button
          className="bottom-gift-button"
          onClick={openGift}
          aria-label="Open digital gifts"
        >
          <span className="gift-button-circle">
            <Gift size={25} />
          </span>
          <span>Gifts</span>
        </button>

        <button
          className="bottom-store-button"
          onClick={() => openStore(TRIVARA_YASH_STORE_URL, "The Trivara Yash Store")}
        >
          <Store size={20} />
          <span className="bottom-nav-label">The Trivara Store</span>
        </button>

        <button onClick={openLogin}>
          <UserRound size={20} />
          <span>User Login</span>
        </button>
      </nav>

    </div>
  );
}

export default App;


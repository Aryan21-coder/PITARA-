import { useState } from "react";
import {
  Menu, X, Flower2, Heart, Mail, Play, Pause, Mic2,
  Edit3, QrCode, BookOpen, Sparkles, ArrowRight,
} from "lucide-react";
import "../styles/App.css";

const images = {
  couple: "https://lh3.googleusercontent.com/aida/ALJJyrDzI9gPv8dpLd8gwrLOLqp8vJgOZpD6PJHlFjz2FGBmdfH5JWohRsIzt1eJegUBsuZoMVN_L-MlimzrQjl7q0pAvx_XOIyumISWSUslyMmhI7P-IAQ1nBhGiHVYuLrLZA6OJkow_Xl5Xyhh0pdK--7ZYRCLoH2cvv0F-YZuTtoJ-n2uJdGVGgRfQY5v5XlpMAiucd4jEkY96TdlZvtKmA_EOfDuZPG9qS3Sl0hYDcxU_FusX1W3hZ8XcVg4OmHK0w",
  bouquet: "https://lh3.googleusercontent.com/aida/ALJJyrAdlfmDIZTVO9fiZ5imXXDoQhK2JUvUg76hfYeIhttI1_cmFxQLXPjUJ5lqhDSOA-NTob43E1jdJFPmBOA_IOd0j44ngH7xXSs2YrGrMfts6igTK-2APTzKIvrp56PidcNn_J7C_PlIVDK_F79ca__Jp9WMiHjQ1V44EDSfzSyRK9iQK-GmOJLpC9FqbEp72NC85Z1JrAZGGICYcQi4XF5thX5c_WxqDZhBS5-s5HLCvDzeBc1V",
  letter: "https://lh3.googleusercontent.com/aida/ALJJyrC-7hzapOQZUzGBU7mTo6ca1OlIXof9ZGZhEGBjFxOX8Ypju5PdCF7dCzh86UUJ5EN2FfjjZThmQw_XcsUZHn1-g-JPuD0Fcn3RZJeZu2vfLowJQ002jQ5SU_DgQxUXT6-1Ss7eA3u4YOgJT536mzoADZE6VPok4bAtl6jaQt7UvslcEvGoYyBlws3mf8iYxf6ORhT3En3SIxguxfXHoqs-3RPT8nLaUph9wwFqA8pDsIsE4wk",
  memories: "/photo-memories.png",
  voice: "https://lh3.googleusercontent.com/aida/ALJJyrAmJT0OgSmjHEP7UFxZjm4FOGwQ6Z9LQc00rgCVCecqnl3C7c1ntPsYFCDe0hQbJojhRcNckFL2w",
  story: "https://lh3.googleusercontent.com/aida/ALJJyrBXcTA_8--spjOTaV-yLH3Gr6BnrR2Mb1ofAQwBhut-YCSmEJuwiUD-LSd_1NEurofy7yLHYvbmd"
};

const gifts = [
  { title: "Digital Bouquets", text: "Flowers that carry more meaning.", image: images.bouquet, tone: "white" },
  { title: "Love Letters", text: "Words somewhere they'll always find them.", image: images.letter, tone: "beige" },
  { title: "Photo Memories", text: "Favorite moments in one little place.", image: images.memories, tone: "blush" },
  { title: "Voice Notes", text: "Hear the feeling behind your words.", image: images.voice, tone: "white" }
];

const steps = [
  { icon: Edit3, number: "01", title: "Create", text: "Make something personal with little details." },
  { icon: QrCode, number: "02", title: "Send", text: "Share via a simple QR code or link." },
  { icon: Mail, number: "03", title: "Open", text: "They scan, open, and experience it." },
  { icon: BookOpen, number: "04", title: "Keep", text: "A memory they can revisit anytime." }
];



function App({ onOpenBouquet })  {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [page, setPage] = useState("home");
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" onClick={closeMenu}>Pitara</a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#how-it-works">How It Works</a>
            <a href="#explore-gifts">Explore Gifts</a>
            <a href="#our-story">Our Story</a>
          </nav>
          <div className="nav-actions">
            <a className="button button-small" href="#create-surprise">Create</a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
            <a href="#explore-gifts" onClick={closeMenu}>Explore Gifts</a>
            <a href="#our-story" onClick={closeMenu}>Our Story</a>
            <a href="#create-surprise" onClick={closeMenu}>Sign In</a>
            <a className="button" href="#create-surprise" onClick={closeMenu}>Create a Surprise</a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <p className="eyebrow">A LITTLE SOMETHING, JUST FOR THEM</p>
            <h1>Make the little thing last a little longer.</h1>
            <p className="hero-description">
              Some feelings deserve more than an ordinary message. Create a personal surprise filled with words, flowers, pictures, and memories they'll want to keep.
            </p>
            <div className="hero-actions">
              <a className="button" href="#create-surprise">Create Your Surprise</a>
              <a className="text-link" href="#how-it-works">Discover how it works <ArrowRight size={15} /></a>
            </div>
          </div>

          <div className="keepsake-board">
            <div className="keepsake-top">
              <article className="gift-note">
                <div className="note-top"><span className="eyebrow">KEEPSAKE</span><Flower2 size={19} /></div>
                <p className="script-note">For You</p>
                <p className="note-caption">Our favorite Sundays &amp; unsaid things.</p>
              </article>
              <article className="photo-card">
                <img src={images.couple} alt="Couple holding coffee cups beside blush roses in warm morning light" />
                <div className="photo-meta"><span>Oct 14</span><Heart size={15} fill="currentColor" /></div>
              </article>
            </div>
            <article className="letter-card">
              <div className="letter-heading"><h2>My dearest,</h2><Mail size={17} /></div>
              <p>I still keep the train ticket from our first autumn walk. Thank you for making ordinary mornings feel like home.</p>
              <span className="signature">Yours, Aarav</span>
            </article>
            <article className={`voice-card ${playing ? "is-playing" : ""}`}>
              <div className="voice-info">
                <button className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause voice note preview" : "Play voice note preview"}>
                  {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <div><strong>Voice Note</strong><span>0:42 · "Before you wake up"</span></div>
              </div>
              <div className="waveform" aria-hidden="true">
                {[8,16,11,21,13,7,17,10,20,12,6,15].map((h,i)=><i key={i} style={{height:`${h}px`,animationDelay:`${i*0.07}s`}} />)}
              </div>
            </article>
          </div>
        </section>

        <section className="gift-section section-pad" id="explore-gifts">
          <div className="section-heading">
            <h2>A gift for every kind of feeling</h2>
            <p>Turn your feelings into something they can open, experience, and treasure.</p>
          </div>
          
        <div className="gift-grid">
          {gifts.map((gift) => (
          <a
          className={`gift-category ${gift.tone}`}
          href="#create-surprise"
          key={gift.title}
          onClick={(e) => {
        if (gift.title === "Digital Bouquets") {
          e.preventDefault();
          onOpenBouquet();
        }
      }}
    >
      <div className="gift-image">
        <img
          src={gift.image}
          alt={`Illustration for ${gift.title}`}
        />
      </div>

      <div>
        <h3>{gift.title}</h3>
        <p>{gift.text}</p>
      </div>
    </a>
  ))}
</div>
</section>

        <section className="how-section section-pad" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">THOUGHTFUL, FROM START TO FINISH</p>
            <h2>Four little steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map(({icon: Icon, number, title, text}) => (
              <article className="step-card" key={number}>
                <div className="step-icon"><Icon size={22} strokeWidth={1.5} /></div>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section section-pad" id="our-story">
          <div className="story-image"><img src={images.story} alt="Artistic flatlay of a linen memory book, printed photographs, handwritten note, and blush gift card" /></div>
          <div className="story-copy">
            <p className="eyebrow">KEPT FOR QUIET EVENINGS</p>
            <p className="script-note story-script">For two</p>
            <h2>Some things are too lovely to lose.</h2>
            <p>Messages disappear in conversations. Photos get buried in galleries. Pitara helps you turn ordinary feelings into personal surprises worth keeping.</p>
            <a className="text-link" href="#create-surprise">Make Something Meaningful <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="final-cta section-pad" id="create-surprise">
          <Sparkles size={24} strokeWidth={1.4} />
          <p className="eyebrow">A LITTLE MOMENT, MADE PERSONAL</p>
          <h2>Someone deserves a little surprise today.</h2>
          <p>Start with a feeling. We'll help you turn it into something unforgettable.</p>
          <a className="button button-dark" href="#explore-gifts">Create Your First Surprise</a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div><a className="brand" href="#top">Pitara</a><p>A little world of thoughtful surprises.</p></div>
          <nav aria-label="Footer navigation">
            <a href="#top">Home</a><a href="#how-it-works">How It Works</a><a href="#explore-gifts">Explore Gifts</a><a href="#our-story">About Us</a><a href="mailto:hello@pitara.example">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom"><span>© 2026 Pitara</span><span>Make little moments last.</span></div>
      </footer>
    </div>
  );
}

export default App;

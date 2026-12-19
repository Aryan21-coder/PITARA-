import React from "react";
import "../styles/BouquetWelcome.css";

function BouquetWelcome({ onBack, onStart }) {
  return (
    <main className="bouquet-page">

      {/* Header */}
      <header className="bouquet-header">
        <button
          className="bouquet-back"
          onClick={onBack || (() => window.history.back())}
        >
          <span>←</span> Back
        </button>

        <div className="bouquet-logo">
          <span className="logo-flower">✿</span>
          <span>PITARA</span>
        </div>

        <div className="header-space"></div>
      </header>

      {/* Main Content */}
      <section className="bouquet-content">

        <p className="bouquet-eyebrow">
          A LITTLE SOMETHING SPECIAL
        </p>

        <h1 className="bouquet-title">
          DEARLY <span>BOUQUET</span>
        </h1>

        <p className="bouquet-subtitle">
          A thoughtful gift, made from the heart.
        </p>

        {/* Bouquet Illustration */}
        <div className="bouquet-art-frame">
          <img
            src="/welcome-bouquet.png"
            alt="Beautiful illustrated flower bouquet"
            className="welcome-bouquet-image"
          />
        </div>

        {/* Description */}
        <div className="bouquet-description">
          <h2>A bouquet, made with love.</h2>

          <p>
            Every flower tells a story. Choose your favourites,
            put them together, and create something beautiful
            for someone who means the world to you.
          </p>
        </div>

        {/* CTA */}
        <button
          className="bouquet-start-btn"
          onClick={onStart}
        >
          Let's Make a Bouquet
          <span>→</span>
        </button>

        <p className="bouquet-footer-note">
          ♡ Made with a little love, just for them.
        </p>

      </section>
    </main>
  );
}

export default BouquetWelcome;
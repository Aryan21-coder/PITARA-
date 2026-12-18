
import React, { useState } from "react";
import "../styles/ChooseFlowers.css";

const flowers = [
  { id: 1, name: "Pink Rose", emoji: "🌹", category: "Romantic", color: "#F4D8DC" },
  { id: 2, name: "Tulip", emoji: "🌷", category: "Elegant", color: "#F8E1E1" },
  { id: 3, name: "Sunflower", emoji: "🌻", category: "Happy", color: "#F8EDC9" },
  { id: 4, name: "Daisy", emoji: "🌼", category: "Sweet", color: "#F5EEDB" },
  { id: 5, name: "Cherry Blossom", emoji: "🌸", category: "Dreamy", color: "#F6E1EA" },
  { id: 6, name: "Lavender", emoji: "🪻", category: "Calm", color: "#E9E1F1" },
  { id: 7, name: "White Lily", emoji: "💮", category: "Graceful", color: "#F1EDE6" },
  { id: 8, name: "Red Rose", emoji: "🌹", category: "Passionate", color: "#F2D9D7" },
];

function ChooseFlowers({ onBack, onContinue }) {
  const [selected, setSelected] = useState({});

  const totalFlowers = Object.values(selected).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const totalPrice = flowers.reduce(
    (total, flower) => total + flower.price * (selected[flower.id] || 0),
    0
  );

  const updateQuantity = (id, change) => {
    setSelected((previous) => {
      const nextQuantity = (previous[id] || 0) + change;
      const updated = { ...previous };

      if (nextQuantity <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQuantity;
      }

      return updated;
    });
  };

  const selectedFlowers = flowers
    .filter((flower) => selected[flower.id])
    .map((flower) => ({
      ...flower,
      quantity: selected[flower.id],
    }));

  return (
    <main className="choose-page">

      {/* Header */}
      <header className="choose-header">
        <button className="choose-back" onClick={onBack}>
          ← Back
        </button>

        <div className="choose-logo">
          <span>✿</span> PITARA
        </div>

        <div className="choose-step">STEP 02 / 04</div>
      </header>

      {/* Introduction */}
      <section className="choose-intro">
        <p className="choose-eyebrow">LET YOUR CREATIVITY BLOOM</p>

        <h1>
          Pick your <span>flowers.</span>
        </h1>

        <p className="choose-description">
          Every flower has a feeling. Choose the ones that
          speak your heart and make your bouquet special.
        </p>
      </section>

      {/* Selection Summary */}
      <section className="selection-summary">
        <div className="summary-left">
          <span className="summary-icon">💐</span>
          <div>
            <h3>Your little bouquet</h3>
            <p>
              {totalFlowers} {totalFlowers === 1 ? "flower" : "flowers"} selected
            </p>
          </div>
        </div>

        <div className="summary-right">
          <span>Estimated total</span>
          <strong>₹{totalPrice}</strong>
        </div>
      </section>

      {/* Flowers */}
      <section className="flowers-section">
        <div className="flowers-heading">
          <div>
            <h2>Flower collection</h2>
            <p>Choose as many as your heart desires.</p>
          </div>

          <span className="flower-count">
            {totalFlowers} selected
          </span>
        </div>

        <div className="flowers-grid">
          {flowers.map((flower) => {
            const quantity = selected[flower.id] || 0;

            return (
              <article
                className={`flower-card ${quantity > 0 ? "flower-selected" : ""}`}
                key={flower.id}
              >
                <div
                  className="flower-image"
                  style={{ backgroundColor: flower.color }}
                >
                  <span>{flower.emoji}</span>

                  {quantity > 0 && (
                    <div className="selected-check">✓</div>
                  )}
                </div>

                <div className="flower-info">
                  <div className="flower-name-row">
                    <h3>{flower.name}</h3>
                
                  </div>

                  <p>{flower.category}</p>

                  <div className="flower-actions">
                    {quantity === 0 ? (
                      <button
                        className="add-flower-btn"
                        onClick={() => updateQuantity(flower.id, 1)}
                      >
                        + Add flower
                      </button>
                    ) : (
                      <div className="quantity-control">
                        <button
                          onClick={() => updateQuantity(flower.id, -1)}
                          aria-label={`Remove one ${flower.name}`}
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          onClick={() => updateQuantity(flower.id, 1)}
                          aria-label={`Add one ${flower.name}`}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Action */}
      <footer className="choose-footer">
        <div className="footer-selection">
          <strong>{totalFlowers} flowers</strong>
          
        </div>

        <button
          className="continue-bouquet-btn"
          disabled={totalFlowers === 0}
          onClick={() => onContinue?.(selectedFlowers)}
        >
          Arrange my bouquet <span>→</span>
        </button>
      </footer>

    </main>
  );
}

export default ChooseFlowers;

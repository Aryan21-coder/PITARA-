import React, { useState } from "react";
import "../styles/ChooseFlowers.css";

const flowers = [
  { id: 1, name: "Lotus", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\lotus.jpg", category: "Peaceful", color: "#F4D8DC" },
  { id: 2, name: "Lavender", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\lavender.jpg", category: "Calm", color: "#E9E1F1" },
  { id: 3, name: "Poppy", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\poppy.jpg", category: "Bold", color: "#F8E1E1" },
  { id: 4, name: "Tulip", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\tulip.jpg", category: "Elegant", color: "#F8E1E1" },
  { id: 5, name: "Rose", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\rose.jpg", category: "Romantic", color: "#F4D8DC" },
  { id: 6, name: "Aster", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\aster.jpg", category: "Dreamy", color: "#E9E1F1" },
  { id: 7, name: "Sunflower", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\sunflower.jpg", category: "Happy", color: "#F8EDC9" },
  { id: 8, name: "Carnation", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\carnation.jpg", category: "Sweet", color: "#F6E1EA" },
  { id: 9, name: "Daffodil", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\daffodil.jpg", category: "Cheerful", color: "#F8EDC9" },
  { id: 10, name: "Orchid", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\orchid.jpg", category: "Graceful", color: "#F1EDE6" },
  { id: 11, name: "Violet", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\violet.jpg", category: "Gentle", color: "#E9E1F1" },
  { id: 12, name: "Lily", image: "E:\PITARA- MVP\Pitara\frontend\public\flowers\lily.jpg", category: "Pure", color: "#F1EDE6" },
];

function ChooseFlowers({ onBack, onContinue }) {
  const [selected, setSelected] = useState({});

  const totalFlowers = Object.values(selected).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const addFlower = (id) => {
    setSelected((previous) => {
      const currentTotal = Object.values(previous).reduce(
        (total, quantity) => total + quantity,
        0
      );

      if (currentTotal >= 12) return previous;

      return {
        ...previous,
        [id]: (previous[id] || 0) + 1,
      };
    });
  };

  const removeFlower = (id) => {
    setSelected((previous) => {
      const currentQuantity = previous[id] || 0;

      if (currentQuantity === 0) return previous;

      const updated = { ...previous };

      if (currentQuantity === 1) {
        delete updated[id];
      } else {
        updated[id] = currentQuantity - 1;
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
    <main className="choose-page" style={{ paddingBottom: "180px" }}>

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
        <p className="choose-eyebrow">
          LET YOUR CREATIVITY BLOOM
        </p>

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
          <div>
            <h3>Your little bouquet</h3>
            <p>
              {totalFlowers} {totalFlowers === 1 ? "flower" : "flowers"} selected
            </p>
          </div>
        </div>

        <div className="summary-right">
          <span>Flower collection</span>
          <strong>12 varieties</strong>
        </div>
      </section>

      {/* Flowers */}
      <section className="flowers-section">
        <div className="flowers-heading">
          <div>
            <h2>Flower collection</h2>
            <p>Tap a flower to add it to your bouquet.</p>
          </div>

          <span className="flower-count">
            {totalFlowers} / 12 selected
          </span>
        </div>

        <p className="flower-selection-hint">
          Choose at least 6 flowers and up to 12.
        </p>

        <div className="flowers-grid">
          {flowers.map((flower) => {
            const quantity = selected[flower.id] || 0;

            return (
              <article
                className={`flower-card ${
                  quantity > 0 ? "flower-selected" : ""
                } ${totalFlowers >= 12 ? "flower-limit-reached" : ""}`}
                key={flower.id}
                onClick={() => addFlower(flower.id)}
                role="button"
                tabIndex={0}
                aria-label={`Add one ${flower.name}. Currently ${quantity} selected.`}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;

                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    addFlower(flower.id);
                  }
                }}
              >
                <div
                  className="flower-image"
                  style={{ backgroundColor: flower.color }}
                >
                  <img
                    src={flower.image}
                    alt={flower.name}
                    className="flower-art"
                  />

                  {quantity > 0 && (
                    <div className="selected-check">
                      {quantity}
                    </div>
                  )}
                </div>

                <div className="flower-info">
                  <div className="flower-name-row">
                    <h3>{flower.name}</h3>

                    {quantity > 0 && (
                      <button
                        type="button"
                        className="remove-flower-btn"
                        aria-label={`Remove one ${flower.name}`}
                        title={`Remove one ${flower.name}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          removeFlower(flower.id);
                        }}
                      >
                        −
                      </button>
                    )}
                  </div>

                  <p>{flower.category}</p>
                </div>
              </article>
            );
          })}
        </div>

        {totalFlowers >= 12 && (
          <p className="flower-limit-message">
            Your bouquet is full! You've selected 12 flowers.
          </p>
        )}
      </section>

      {/* Bottom Action */}
      <footer className="choose-footer">
        <div className="footer-selection">
          <strong>{totalFlowers} / 12 flowers</strong>
          <span>
            {totalFlowers < 6
              ? `${6 - totalFlowers} more to go`
              : "Ready to arrange!"}
          </span>
        </div>

        <button
          className="continue-bouquet-btn"
          disabled={totalFlowers < 6}
          onClick={() => onContinue?.(selectedFlowers)}
        >
          Arrange my bouquet <span>→</span>
        </button>
      </footer>

    </main>
  );
}

export default ChooseFlowers;
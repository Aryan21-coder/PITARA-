
import { QRCodeCanvas } from "qrcode.react";
import "../styles/FinalGift.css";

function FinalGift({ gift, onBack }) {
  const flowers = gift?.flowers || [];
  const message = gift?.message?.message || "";
  const greenery = gift?.bouquet?.greenery || "Classic Greenery";

  // The URL contains the gift information for the recipient.
  const giftPayload = {
    flowers,
    greenery,
    arrangement: gift?.bouquet?.arrangement || 0,
    message,
  };

  const encodedGift = encodeURIComponent(JSON.stringify(giftPayload));

  const giftUrl = `${window.location.origin}${window.location.pathname}?gift=${encodedGift}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(giftUrl);
      alert("Gift link copied!");
    } catch {
      alert("Unable to copy the link. Please copy it from the address field.");
    }
  };

  const totalFlowers = flowers.reduce(
    (total, flower) => total + (Number(flower.quantity) || 0),
    0
  );

  return (
    <main className="final-gift-page">
      <header className="final-gift-header">
        <h1>Dearly Bouquet</h1>
      </header>

      <section className="final-gift-content">
        <p className="final-gift-eyebrow">MADE WITH LOVE</p>

        <h2>Your Gift Is Ready!</h2>

        <p className="final-gift-description">
          A little bouquet, a little love, and a special message.
        </p>

        <div className="final-gift-preview">
          <div className="final-gift-flowers">
            {flowers.map((flower, index) => (
              <span key={`${flower.name || flower.title || "flower"}-${index}`}>
                {(flower.emoji || "🌸").repeat(
                  Math.min(Number(flower.quantity) || 1, 5)
                )}
              </span>
            ))}
          </div>

          <p className="final-gift-flower-count">
            {totalFlowers} FLOWERS · {greenery}
          </p>

          <div className="final-gift-letter">
            <p>{message || "A special message written just for you."}</p>
          </div>
        </div>

        <div className="final-gift-qr-section">
          <h3>YOUR GIFT QR CODE</h3>

          <p>
            Let someone scan this code to open their special gift.
          </p>

          <div className="final-gift-qr">
            <QRCodeCanvas
              value={giftUrl}
              size={210}
              level="H"
              includeMargin
            />
          </div>

          <p className="final-gift-scan-text">
            SCAN TO OPEN YOUR GIFT
          </p>

          <button
            className="final-gift-copy"
            onClick={copyLink}
          >
            COPY GIFT LINK
          </button>
        </div>
      </section>

      <footer className="final-gift-footer">
        <button
          className="final-gift-back"
          onClick={onBack}
        >
          BACK
        </button>
      </footer>
    </main>
  );
}

export default FinalGift;

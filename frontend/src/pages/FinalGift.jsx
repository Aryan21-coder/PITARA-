import { QRCodeCanvas } from "qrcode.react";
import "../styles/ArrangeBouquet.css";
import "../styles/FinalGift.css";

const greeneryStyles = [
  { name: "Classic Greenery", image: "/greenery/greenery1.png" },
  { name: "Soft Eucalyptus", image: "/greenery/greenery2.png" },
  { name: "Tropical Greenery", image: "/greenery/greenery3.png" },
];

function FinalGift({ gift, onBack }) {
  const flowers = gift?.flowers || [];
  const message = gift?.message?.message || "";
  const greenery = gift?.bouquet?.greenery || "Classic Greenery";
  const arrangement = Number(gift?.bouquet?.arrangement) || 0;

  const selectedGreenery =
    greeneryStyles.find((item) => item.name === greenery) ||
    greeneryStyles[0];

  const bouquetFlowers = flowers.flatMap((flower, index) => {
    const quantity = Math.max(0, Number(flower.quantity) || 0);

    return Array.from({ length: quantity }, (_, i) => ({
      ...flower,
      id: `${index}-${i}`,
      displayName: flower.name || flower.title || flower.label || "Flower",
    }));
  });

  const giftPayload = {
    flowers,
    greenery,
    arrangement,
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
          <div className="final-gift-bouquet">
            {bouquetFlowers.length > 0 ? (
              <>
                <div className={`bouquet-art arrangement-${arrangement}`}>
                  <div className="bouquet-greenery">
                    <img
                      src={selectedGreenery.image}
                      alt={selectedGreenery.name}
                      className="greenery-art"
                    />
                  </div>

                  <div className="bouquet-flowers">
                    {bouquetFlowers.map((flower, index) => (
                      <div
                        className={`bouquet-flower flower-position-${index % 9}`}
                        key={flower.id}
                        title={flower.displayName}
                      >
                        <img
                          src={flower.image}
                          alt={flower.displayName}
                          className="bouquet-flower-image"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <p className="final-gift-flower-count">
                  YOUR BOUQUET · {bouquetFlowers.length} FLOWERS
                </p>
              </>
            ) : (
              <p>No flowers selected.</p>
            )}
          </div>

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
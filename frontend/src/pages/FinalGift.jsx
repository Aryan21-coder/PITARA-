
import { useEffect, useMemo, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import api from "../services/api";

import "../styles/ArrangeBouquet.css";
import "../styles/FinalGift.css";

const greeneryStyles = [
  { name: "Classic Greenery", image: "/greenery/greenery1.png" },
  { name: "Soft Eucalyptus", image: "/greenery/greenery2.png" },
  { name: "Tropical Greenery", image: "/greenery/greenery3.png" },
];

function FinalGift({ gift, onBack }) {
  const flowers = Array.isArray(gift?.flowers) ? gift.flowers : [];

  const message =
    typeof gift?.message === "string"
      ? gift.message
      : gift?.message?.message || "";

  const bouquetData = gift?.bouquet || gift || {};

  const greenery = bouquetData.greenery || "Classic Greenery";
  const arrangement = Number(bouquetData.arrangement ?? 0);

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

  const giftPayload = useMemo(
    () => ({
      flowers,
      greenery,
      arrangement,
      message,
    }),
    [flowers, greenery, arrangement, message]
  );

  const [giftUrl, setGiftUrl] = useState("");
  const [saving, setSaving] = useState(true);
  const [saveError, setSaveError] = useState("");

  const savedPayload = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const payloadString = JSON.stringify(giftPayload);

    if (savedPayload.current === payloadString) return;

    savedPayload.current = payloadString;

    const saveGift = async () => {
      setSaving(true);
      setSaveError("");
      setGiftUrl("");

      try {
        const response = await api.post("/gifts/", {
          gift_data: giftPayload,
        });

        if (cancelled) return;

        const giftId = response.data.gift_id;

        if (!giftId) {
          throw new Error("Gift ID was not returned by the server.");
        }

        const shortUrl =
          `${window.location.origin}${window.location.pathname}?gift=${giftId}`;

        setGiftUrl(shortUrl);
      } catch (error) {
        if (cancelled) return;

        console.error("Unable to save gift:", error);
        savedPayload.current = null;

        setSaveError(
          "Unable to save your gift. Please check your connection and try again."
        );
      } finally {
        if (!cancelled) {
          setSaving(false);
        }
      }
    };

    saveGift();

    return () => {
      cancelled = true;
    };
  }, [giftPayload]);

  const copyLink = async () => {
    if (!giftUrl) return;

    try {
      await navigator.clipboard.writeText(giftUrl);
      alert("Gift link copied!");
    } catch {
      alert("Unable to copy the link.");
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
            {saving ? (
              <p>Saving your gift...</p>
            ) : giftUrl ? (
              <QRCodeCanvas
                value={giftUrl}
                size={210}
                level="H"
                includeMargin
              />
            ) : (
              <p>{saveError}</p>
            )}
          </div>

          <p className="final-gift-scan-text">
            {saving
              ? "PREPARING YOUR GIFT"
              : giftUrl
                ? "SCAN TO OPEN YOUR GIFT"
                : "GIFT LINK UNAVAILABLE"}
          </p>

          <button
            className="final-gift-copy"
            onClick={copyLink}
            disabled={saving || !giftUrl}
          >
            {saving ? "SAVING GIFT..." : "COPY GIFT LINK"}
          </button>
        </div>
      </section>

      <footer className="final-gift-footer">
        <button className="final-gift-back" onClick={onBack}>
          BACK
        </button>
      </footer>
    </main>
  );
}

export default FinalGift;

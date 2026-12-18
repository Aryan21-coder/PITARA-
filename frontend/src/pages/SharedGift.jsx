
import "../styles/SharedGift.css";

function SharedGift({ gift }) {
  if (!gift) {
    return <main className="shared-gift-page">Gift not found.</main>;
  }

  const flowers = gift.flowers || [];

  return (
    <main className="shared-gift-page">
      <header className="shared-gift-header">
        <h1>Dearly Bouquet</h1>
        <p>A LITTLE SOMETHING JUST FOR YOU</p>
      </header>

      <section className="shared-gift-bouquet">
        <div className="shared-gift-flowers">
          {flowers.map((flower, index) => (
            <div key={index} className="shared-gift-flower">
              <span>
                {(flower.emoji || "🌸").repeat(
                  Math.min(Number(flower.quantity) || 1, 5)
                )}
              </span>
              <small>
                {flower.name || flower.title || flower.label || "Flower"}
                {" × "}
                {flower.quantity || 1}
              </small>
            </div>
          ))}
        </div>

        <p className="shared-gift-greenery">
          {gift.greenery || "Classic Greenery"}
        </p>
      </section>

      <section className="shared-gift-letter">
        <h2>A LETTER FOR YOU</h2>
        <div className="shared-gift-message">
          {gift.message || "You are special. Never forget that. ❤️"}
        </div>
      </section>

      <p className="shared-gift-footer">
        MADE WITH LOVE · DEARLY BOUQUET
      </p>
    </main>
  );
}

export default SharedGift;

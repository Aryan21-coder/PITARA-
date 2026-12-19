
import "../styles/ArrangeBouquet.css";
import "../styles/SharedGift.css";

const greeneryStyles = [
  { name: "Classic Greenery", image: "/greenery/greenery1.png" },
  { name: "Soft Eucalyptus", image: "/greenery/greenery2.png" },
  { name: "Tropical Greenery", image: "/greenery/greenery3.png" },
];

function SharedGift({ gift }) {
  if (!gift) {
    return <main className="shared-gift-page">Gift not found.</main>;
  }

  const flowers = gift.flowers || [];
  const arrangement = Number(gift.arrangement) || 0;

  const selectedGreenery =
    greeneryStyles.find((item) => item.name === gift.greenery) ||
    greeneryStyles[0];

  const bouquetFlowers = flowers.flatMap((flower, index) => {
    const quantity = Math.max(0, Number(flower.quantity) || 0);

    return Array.from({ length: quantity }, (_, i) => ({
      ...flower,
      id: `${index}-${i}`,
      displayName: flower.name || flower.title || flower.label || "Flower",
    }));
  });

  return (
    <main className="shared-gift-page">
      <header className="shared-gift-header">
        <h1>Dearly Bouquet</h1>
        <p>A LITTLE SOMETHING JUST FOR YOU</p>
      </header>

      <section className="shared-gift-bouquet">

        <div className="bouquet-stage">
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

              <p className="bouquet-count">
                YOUR BOUQUET · {bouquetFlowers.length} FLOWERS
              </p>
            </>
          ) : (
            <p>No flowers in this bouquet.</p>
          )}
        </div>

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
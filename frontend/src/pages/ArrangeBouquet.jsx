
import { useState } from "react";
import "./../styles/ArrangeBouquet.css";

const greeneryStyles = [
  { name: "Classic Greenery", image: "E:\PITARA- MVP\Pitara\frontend\public\greenery\greenery1.png" },
  { name: "Soft Eucalyptus", image: "E:\PITARA- MVP\Pitara\frontend\public\greenery\greenery2.png" },
  { name: "Tropical Greenery", image: "E:\PITARA- MVP\Pitara\frontend\public\greenery\greenery3.png" },
];

function ArrangeBouquet({ flowers = [], onBack, onNext }) {
  const [arrangement, setArrangement] = useState(0);
  const [greenery, setGreenery] = useState(0);

  const bouquetFlowers = flowers.flatMap((flower, index) => {
    const quantity = Math.max(0, Number(flower.quantity) || 0);

    return Array.from({ length: quantity }, (_, i) => ({
      ...flower,
      id: `${index}-${i}`,
      displayName: flower.name || flower.title || flower.label || "Flower",
    }));
  });

  const totalFlowers = bouquetFlowers.length;

  const estimatedPrice = flowers.reduce((total, flower) => {
    return total + (Number(flower.price) || 0) * (Number(flower.quantity) || 0);
  }, 0);

  const changeArrangement = () => {
    setArrangement((previous) => (previous + 1) % 4);
  };

  const changeGreenery = () => {
    setGreenery((previous) => (previous + 1) % greeneryStyles.length);
  };

  const handleNext = () => {
    onNext?.({
      flowers,
      greenery: greeneryStyles[greenery].name,
      arrangement,
      estimatedPrice,
    });
  };

  return (
    <main className="arrange-page">
      <header className="arrange-header">
        <h1>Dearly Bouquet</h1>
      </header>

      <section className="arrange-controls">
        <h2>CUSTOMIZE YOUR BOUQUET</h2>

        <button
          className="arrange-button arrange-button-filled"
          onClick={changeArrangement}
        >
          TRY A NEW ARRANGEMENT
        </button>

        <button
          className="arrange-button arrange-button-outline"
          onClick={changeGreenery}
        >
          CHANGE GREENERY
        </button>

        <p className="greenery-label">
          {greeneryStyles[greenery].name}
        </p>
      </section>

      <section className="bouquet-stage">
        {totalFlowers > 0 ? (
          <>
            <div className={`bouquet-art arrangement-${arrangement}`}>
              <div className="bouquet-greenery">
                <img
                  src={greeneryStyles[greenery].image}
                  alt={greeneryStyles[greenery].name}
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
              YOUR BOUQUET · {totalFlowers} FLOWERS
            </p>
          </>
        ) : (
          <div className="empty-bouquet">
            <span>💐</span>
            <p>No flowers selected yet.</p>
            <button onClick={onBack}>
              GO BACK AND SELECT FLOWERS
            </button>
          </div>
        )}
      </section>

      <footer className="arrange-footer">
        <div className="arrange-navigation">
          <button
            className="arrange-button arrange-button-outline"
            onClick={onBack}
          >
            BACK
          </button>

          <button
            className="arrange-button arrange-button-filled"
            onClick={handleNext}
            disabled={totalFlowers === 0}
          >
            NEXT
          </button>
        </div>
      </footer>
    </main>
  );
}

export default ArrangeBouquet;
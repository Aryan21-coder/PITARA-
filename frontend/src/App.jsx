
import { useState } from "react";

import HomePage from "./pages/App";
import BouquetWelcome from "./pages/BouquetWelcome";
import ChooseFlowers from "./pages/ChooseFlowers";
import ArrangeBouquet from "./pages/ArrangeBouquet";
import LoveLetter from "./pages/LoveLetter";
import FinalGift from "./pages/FinalGift";
import SharedGift from "./pages/SharedGift";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const [selectedFlowers, setSelectedFlowers] = useState([]);
  const [bouquetDesign, setBouquetDesign] = useState(null);
  const [giftMessage, setGiftMessage] = useState(null);

  // Check whether this page was opened using a gift QR link.
  const [sharedGift] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const giftData = params.get("gift");

    if (!giftData) return null;

    try {
      return JSON.parse(giftData);
    } catch (error) {
      console.error("Invalid gift link:", error);
      return null;
    }
  });

  // Show recipient's gift when QR link is opened.
  if (sharedGift) {
    return <SharedGift gift={sharedGift} />;
  }

  return (
    <>
      {/* HOME PAGE */}
      {currentPage === "home" && (
        <HomePage
          onOpenBouquet={() => setCurrentPage("bouquet")}
        />
      )}

      {/* BOUQUET WELCOME */}
      {currentPage === "bouquet" && (
        <BouquetWelcome
          onBack={() => setCurrentPage("home")}
          onStart={() => setCurrentPage("choose-flowers")}
        />
      )}

      {/* CHOOSE FLOWERS */}
      {currentPage === "choose-flowers" && (
        <ChooseFlowers
          onBack={() => setCurrentPage("bouquet")}
          onContinue={(flowers) => {
            setSelectedFlowers(flowers);
            setCurrentPage("arrange-bouquet");
          }}
        />
      )}

      {/* ARRANGE BOUQUET */}
      {currentPage === "arrange-bouquet" && (
        <ArrangeBouquet
          flowers={selectedFlowers}
          onBack={() => setCurrentPage("choose-flowers")}
          onNext={(design) => {
            setBouquetDesign(design);
            setCurrentPage("love-letter");
          }}
        />
      )}

      {/* LOVE LETTER */}
      {currentPage === "love-letter" && (
        <LoveLetter
          onBack={() => setCurrentPage("arrange-bouquet")}
          onNext={(message) => {
            setGiftMessage(message);
            setCurrentPage("gift-preview");
          }}
        />
      )}

      {/* FINAL GIFT AND QR CODE */}
      {currentPage === "gift-preview" && (
        <FinalGift
          gift={{
            flowers: selectedFlowers,
            bouquet: bouquetDesign,
            message: giftMessage,
          }}
          onBack={() => setCurrentPage("love-letter")}
        />
      )}
    </>
  );
}

export default App;

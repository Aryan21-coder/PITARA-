import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";

import HomePage from "./pages/App";
import BouquetWelcome from "./pages/BouquetWelcome";
import ChooseFlowers from "./pages/ChooseFlowers";
import ArrangeBouquet from "./pages/ArrangeBouquet";
import LoveLetter from "./pages/LoveLetter";
import FinalGift from "./pages/FinalGift";
import SharedGift from "./pages/SharedGift";
import api from "./services/api";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const [selectedFlowers, setSelectedFlowers] = useState([]);
  const [bouquetDesign, setBouquetDesign] = useState(null);
  const [giftMessage, setGiftMessage] = useState(null);

  // Read the shared gift ID from the URL.
  const [giftId] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("gift");
  });

  const [sharedGift, setSharedGift] = useState(null);
  const [loadingGift, setLoadingGift] = useState(Boolean(giftId));
  const [giftError, setGiftError] = useState("");

  // Fetch the saved gift from Django.
  useEffect(() => {
    if (!giftId) return;

    const fetchGift = async () => {
      try {
        const response = await api.get(`/gifts/${giftId}/`);
        setSharedGift(response.data.gift_data);
      } catch (error) {
        console.error("Unable to load shared gift:", error);
        setGiftError("This gift could not be found. Please check the link.");
      } finally {
        setLoadingGift(false);
      }
    };

    fetchGift();
  }, [giftId]);

  // Recipient view: show only the shared gift.
  if (giftId) {
    if (loadingGift) {
      return (
        <main className="shared-gift-page">
          <h2>Preparing your special gift...</h2>
          <p>Please wait a moment ❤️</p>
        </main>
      );
    }

    if (giftError || !sharedGift) {
      return (
        <main className="shared-gift-page">
          <h2>Oops!</h2>
          <p>{giftError || "Gift not found."}</p>
        </main>
      );
    }

    return <SharedGift gift={sharedGift} />;
  }

  // Sender experience.
  return (
    <>
      {currentPage === "home" && (
        <HomePage
          onOpenBouquet={() => setCurrentPage("bouquet")}
        />
      )}

      {currentPage === "bouquet" && (
        <BouquetWelcome
          onBack={() => setCurrentPage("home")}
          onStart={() => setCurrentPage("choose-flowers")}
        />
      )}

      {currentPage === "choose-flowers" && (
        <ChooseFlowers
          onBack={() => setCurrentPage("bouquet")}
          onContinue={(flowers) => {
            setSelectedFlowers(flowers);
            setCurrentPage("arrange-bouquet");
          }}
        />
      )}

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

      {currentPage === "love-letter" && (
        <LoveLetter
          onBack={() => setCurrentPage("arrange-bouquet")}
          onNext={(message) => {
            setGiftMessage(message);
            setCurrentPage("gift-preview");
          }}
        />
      )}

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
    <Analytics />
    </>
  );
}

export default App;

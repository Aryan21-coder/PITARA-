
import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";

import HomePage from "./pages/App";
import BouquetWelcome from "./pages/BouquetWelcome";
import ChooseFlowers from "./pages/ChooseFlowers";
import ArrangeBouquet from "./pages/ArrangeBouquet";
import LoveLetter from "./pages/LoveLetter";
import TypewriterLoveLetter from "./pages/TypewriterLoveLetter";
import FinalGift from "./pages/FinalGift";
import SharedGift from "./pages/SharedGift";
import api from "./services/api";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Existing bouquet states
  const [selectedFlowers, setSelectedFlowers] = useState([]);
  const [bouquetDesign, setBouquetDesign] = useState(null);
  const [giftMessage, setGiftMessage] = useState(null);

  // New Typewriter Love Letter state
  const [typewriterLetter, setTypewriterLetter] = useState(null);

  // Read shared gift ID from URL
  const [giftId] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("gift");
  });

  const [sharedGift, setSharedGift] = useState(null);
  const [loadingGift, setLoadingGift] = useState(Boolean(giftId));
  const [giftError, setGiftError] = useState("");

  // Browser and Android back button
  useEffect(() => {
    const existingState = window.history.state || {};

    window.history.replaceState(
      {
        ...existingState,
        pitara: true,
        page: "home",
      },
      "",
      window.location.href
    );

    const handlePopState = (event) => {
      if (event.state?.pitara && event.state?.page) {
        setCurrentPage(event.state.page);
      } else {
        setCurrentPage("home");
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigate between pages
  const navigateTo = (page) => {
    if (page === currentPage) return;

    window.history.pushState(
      {
        pitara: true,
        page,
      },
      "",
      window.location.href
    );

    setCurrentPage(page);
  };

  // Back button navigation
  const goBack = (fallbackPage) => {
    if (
      window.history.state?.pitara &&
      window.history.state?.page !== "home"
    ) {
      window.history.back();
    } else {
      navigateTo(fallbackPage);
    }
  };

  // Fetch shared gift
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

  // Recipient view
  if (giftId) {
    if (loadingGift) {
      return (
        <>
          <main className="shared-gift-page">
            <h2>Preparing your special gift...</h2>
            <p>Please wait a moment ❤️</p>
          </main>
          <Analytics />
        </>
      );
    }

    if (giftError || !sharedGift) {
      return (
        <>
          <main className="shared-gift-page">
            <h2>Oops!</h2>
            <p>{giftError || "Gift not found."}</p>
          </main>
          <Analytics />
        </>
      );
    }

    return (
      <>
        <SharedGift gift={sharedGift} />
        <Analytics />
      </>
    );
  }

  // Sender experience
  return (
    <>
      {currentPage === "home" && (
        <HomePage
          onOpenBouquet={() => navigateTo("bouquet")}
          onOpenTypewriterLoveLetter={() =>
            navigateTo("typewriter-love-letter")
          }
        />
      )}

      {/* Existing bouquet experience */}
      {currentPage === "bouquet" && (
        <BouquetWelcome
          onBack={() => goBack("home")}
          onStart={() => navigateTo("choose-flowers")}
        />
      )}

      {currentPage === "choose-flowers" && (
        <ChooseFlowers
          onBack={() => goBack("bouquet")}
          onContinue={(flowers) => {
            setSelectedFlowers(flowers);
            navigateTo("arrange-bouquet");
          }}
        />
      )}

      {currentPage === "arrange-bouquet" && (
        <ArrangeBouquet
          flowers={selectedFlowers}
          onBack={() => goBack("choose-flowers")}
          onNext={(design) => {
            setBouquetDesign(design);
            navigateTo("love-letter");
          }}
        />
      )}

      {currentPage === "love-letter" && (
        <LoveLetter
          onBack={() => goBack("arrange-bouquet")}
          onNext={(message) => {
            setGiftMessage(message);
            navigateTo("gift-preview");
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
          onBack={() => goBack("love-letter")}
        />
      )}

      {/* New independent Typewriter Love Letter experience */}
      {currentPage === "typewriter-love-letter" && (
        <TypewriterLoveLetter
          onBack={() => goBack("home")}
          onNext={(letterData) => {
            setTypewriterLetter(letterData);
            console.log("Typewriter letter created:", letterData);
          }}
        />
      )}

      <Analytics />
    </>
  );
}

export default App;

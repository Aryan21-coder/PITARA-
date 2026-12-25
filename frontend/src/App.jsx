
import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";

// Existing pages
import HomePage from "./pages/App";
import BouquetWelcome from "./pages/BouquetWelcome";
import ChooseFlowers from "./pages/ChooseFlowers";
import ArrangeBouquet from "./pages/ArrangeBouquet";
import LoveLetter from "./pages/LoveLetter";
import TypewriterLoveLetter from "./pages/TypewriterLoveLetter";
import FinalGift from "./pages/FinalGift";
import SharedGift from "./pages/SharedGift";

// Account pages
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";

// Memories pages
import MemoriesBucket from "./pages/MemoriesBucket";
import CreateMemory from "./pages/CreateMemory";

// API services
import api, {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "./services/api";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // User authentication
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pitara_user")) || null;
    } catch {
      return null;
    }
  });

  // Existing bouquet states
  const [selectedFlowers, setSelectedFlowers] = useState([]);
  const [bouquetDesign, setBouquetDesign] = useState(null);
  const [giftMessage, setGiftMessage] = useState(null);

  // Typewriter letter state
  const [typewriterLetter, setTypewriterLetter] = useState(null);

  // Shared gift ID
  const [giftId] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("gift");
  });

  const [sharedGift, setSharedGift] = useState(null);
  const [loadingGift, setLoadingGift] = useState(Boolean(giftId));
  const [giftError, setGiftError] = useState("");

  // Browser navigation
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

  // Navigation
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

  // Back navigation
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

  // Restore login session after refreshing website
  useEffect(() => {
    const token = localStorage.getItem("pitara_token");

    if (!token) return;

    const restoreSession = async () => {
      try {
        const userData = await getCurrentUser();

        setUser(userData);

        localStorage.setItem(
          "pitara_user",
          JSON.stringify(userData)
        );

        setCurrentPage("dashboard");

        window.history.replaceState(
          {
            pitara: true,
            page: "dashboard",
          },
          "",
          window.location.href
        );
      } catch (error) {
        console.error("Unable to restore login session:", error);

        localStorage.removeItem("pitara_token");
        localStorage.removeItem("pitara_user");

        setUser(null);
      }
    };

    restoreSession();
  }, []);

  // Fetch shared gift
  useEffect(() => {
    if (!giftId) return;

    const fetchGift = async () => {
      try {
        const response = await api.get(`/gifts/${giftId}/`);
        setSharedGift(response.data.gift_data);
      } catch (error) {
        console.error("Unable to load shared gift:", error);

        setGiftError(
          "This gift could not be found. Please check the link."
        );
      } finally {
        setLoadingGift(false);
      }
    };

    fetchGift();
  }, [giftId]);

  // LOGIN
  const handleLogin = async (credentials) => {
    try {
      const response = await loginUser(credentials);

      if (response.success) {
        setUser(response.user);

        localStorage.setItem(
          "pitara_user",
          JSON.stringify(response.user)
        );

        alert("Welcome back to Pitara! ❤️");
        navigateTo("dashboard");
      }

      return response;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  // SIGNUP
  const handleSignup = async (userData) => {
    try {
      const response = await registerUser(userData);

      if (response.success) {
        setUser(response.user);

        localStorage.setItem(
          "pitara_user",
          JSON.stringify(response.user)
        );

        alert("Your Pitara account has been created! ❤️");
        navigateTo("dashboard");
      }

      return response;
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
    }

    localStorage.removeItem("pitara_token");
    localStorage.removeItem("pitara_user");

    setUser(null);
    navigateTo("home");
  };

  // Shared recipient experience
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

  // MAIN APPLICATION
  return (
    <>
      {/* HOMEPAGE */}
      {currentPage === "home" && (
        <HomePage
          onOpenBouquet={() => navigateTo("bouquet")}
          onOpenTypewriterLoveLetter={() =>
            navigateTo("typewriter-love-letter")
          }
          onOpenLogin={() =>
            navigateTo(user ? "dashboard" : "login")
          }
        />
      )}

      {/* BOUQUET EXPERIENCE */}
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

      {/* TYPEWRITER LOVE LETTER */}
      {currentPage === "typewriter-love-letter" && (
        <TypewriterLoveLetter
          onBack={() => goBack("home")}
          onNext={(letterData) => {
            setTypewriterLetter(letterData);

            console.log(
              "Typewriter letter created:",
              letterData
            );
          }}
        />
      )}

      {/* LOGIN */}
      {currentPage === "login" && (
        <Login
          onLogin={handleLogin}
          onSignup={() => navigateTo("signup")}
          onForgotPassword={() =>
            console.log("Forgot password selected")
          }
        />
      )}

      {/* SIGNUP */}
      {currentPage === "signup" && (
        <Signup
          onSignup={handleSignup}
          onLogin={() => navigateTo("login")}
        />
      )}

      {/* USER DASHBOARD */}
      {currentPage === "dashboard" && user && (
        <UserDashboard
          user={user}
          onLogout={handleLogout}
          onOpenMemories={() => navigateTo("memories")}
        />
      )}

      {/* MEMORIES BUCKET */}
      {currentPage === "memories" && user && (
        <MemoriesBucket
          onBack={() => navigateTo("dashboard")}
          onCreateMemory={() => navigateTo("create-memory")}
        />
      )}

      {/* CREATE MEMORY */}
      {currentPage === "create-memory" && user && (
        <CreateMemory
          onBack={() => navigateTo("memories")}
          onSaved={() => navigateTo("memories")}
        />
      )}

      {/* PROTECT MEMORIES PAGES */}
      {(currentPage === "memories" ||
        currentPage === "create-memory") &&
        !user && (
          <Login
            onLogin={handleLogin}
            onSignup={() => navigateTo("signup")}
          />
        )}

      {/* FALLBACK FOR MISSING ACCOUNT */}
      {currentPage === "dashboard" && !user && (
        <Login
          onLogin={handleLogin}
          onSignup={() => navigateTo("signup")}
        />
      )}

      <Analytics />
    </>
  );
}

export default App;


import { useState } from "react";
import "../styles/LoveLetter.css";

function LoveLetter({ onBack, onNext }) {
  const [message, setMessage] = useState(
    "Dear Beloved,\n\nI have so much to tell you, but only this much space on this card! Still, you must know...\n\n\nSincerely,\nSecret Admirer"
  );

  const [email, setEmail] = useState("");
  const [updates, setUpdates] = useState(false);

  const handleNext = () => {
    onNext?.({
      message,
      email,
      updates,
    });
  };

  return (
    <main className="personalize-page">
      <header className="personalize-header">
        <h1>Dearly Bouquet</h1>
      </header>

      <section className="card-writing-section">
        <h2>WRITE THE CARD</h2>

        <textarea
          className="card-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your personal message here..."
          maxLength={500}
        />

        <div className="message-counter">
          {message.length}/500
        </div>
      </section>

      <section className="email-section">
        <label htmlFor="gift-email">
          YOUR EMAIL <span>(optional)</span>
        </label>

        <input
          id="gift-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </section>

      <section className="updates-section">
        <label htmlFor="flower-updates">
          Keep me updated about the latest flowers
        </label>

        <input
          id="flower-updates"
          type="checkbox"
          checked={updates}
          onChange={(e) => setUpdates(e.target.checked)}
        />
      </section>

      <footer className="personalize-footer">
        <button
          className="personalize-button personalize-back"
          onClick={onBack}
        >
          BACK
        </button>

        <button
          className="personalize-button personalize-next"
          onClick={handleNext}
        >
          NEXT
        </button>
      </footer>
    </main>
  );
}

export default LoveLetter;

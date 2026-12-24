
import React, { useState } from "react";
import "../styles/TypewriterLoveLetter.css";

function TypewriterLoveLetter({ onBack, onNext }) {
  const [recipient, setRecipient] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [signature, setSignature] = useState("Forever yours...");
  const [typingSound, setTypingSound] = useState(true);
  const [finishingBell, setFinishingBell] = useState(true);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const MAX_CHARACTERS = 2000;

  const handlePreview = () => {
    if (!recipient.trim() || !message.trim()) {
      alert("Please enter the recipient's name and your letter.");
      return;
    }

    setIsPreviewing(true);
  };

  const handleContinue = () => {
    if (!recipient.trim() || !message.trim()) {
      alert("Please enter the recipient's name and your letter.");
      return;
    }

    const letterData = {
      type: "typewriter",
      recipient,
      title,
      message,
      signature,
      settings: {
        typingSound,
        finishingBell,
        animation: "realistic",
        signatureAnimation: "handwritten-heart",
      },
    };

    if (onNext) {
      onNext(letterData);
    }
  };

  return (
    <main className="typewriter-page">
      <header className="typewriter-header">
        <button
          className="typewriter-back"
          onClick={onBack}
          type="button"
        >
          ← Back
        </button>

        <div className="typewriter-brand">
          <h2>PITARA</h2>
          <span>Little things, deeply felt.</span>
        </div>
      </header>

      <section className="typewriter-hero">
        <span className="typewriter-eyebrow">A PERSONAL GIFT</span>
        <h1>A Letter From Your Heart</h1>
        <p>
          Some feelings deserve more than a message.
          Write something they can keep forever.
        </p>
      </section>

      <section className="typewriter-layout">
        <div className="letter-editor">
          <div className="editor-heading">
            <div>
              <span className="editor-label">YOUR WORDS, YOUR FEELINGS</span>
              <h2>Compose Your Letter</h2>
              <p>Typed word by word when your partner opens their gift.</p>
            </div>
            <span className="editor-icon">✉</span>
          </div>

          <div className="letter-form">
            <label htmlFor="letter-recipient">Recipient's name</label>
            <input
              id="letter-recipient"
              type="text"
              placeholder="Who is this letter for?"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />

            <label htmlFor="letter-title">Letter title</label>
            <input
              id="letter-title"
              type="text"
              placeholder="A little something for you..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label htmlFor="letter-message">Letter message</label>
            <textarea
              id="letter-message"
              placeholder={"My dearest love,\n\nThere are so many things I want to tell you..."}
              value={message}
              maxLength={MAX_CHARACTERS}
              onChange={(e) => setMessage(e.target.value)}
            />

            <div className="letter-helper">
              <span>Use line breaks for natural pauses between thoughts.</span>
              <span>{message.length} / {MAX_CHARACTERS} characters</span>
            </div>

            <label htmlFor="letter-signature">Signature</label>
            <input
              id="letter-signature"
              type="text"
              placeholder="Forever yours..."
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
            />

            <div className="signature-preview">
              <span>Handwritten preview</span>
              <p>{signature || "Forever yours..."}</p>
              <span className="signature-heart">♥</span>
            </div>
          </div>

          <div className="letter-settings">
            <div className="settings-heading">
              <span>♥</span>
              <div>
                <h3>Make it feel special</h3>
                <p>Recipient experience</p>
              </div>
            </div>

            <div className="setting-row">
              <div>
                <span className="setting-icon">⌨</span>
                <span>Typing sound</span>
              </div>
              <button
                type="button"
                className={`toggle-switch ${typingSound ? "active" : ""}`}
                aria-label="Toggle typing sound"
                aria-pressed={typingSound}
                onClick={() => setTypingSound(!typingSound)}
              >
                <span />
              </button>
            </div>

            <div className="setting-row">
              <div>
                <span className="setting-icon">♬</span>
                <span>Finishing bell</span>
              </div>
              <button
                type="button"
                className={`toggle-switch ${finishingBell ? "active" : ""}`}
                aria-label="Toggle finishing bell"
                aria-pressed={finishingBell}
                onClick={() => setFinishingBell(!finishingBell)}
              >
                <span />
              </button>
            </div>

            <div className="included-row">
              <span>✧</span>
              <div>
                <strong>Realistic typewriter animation</strong>
                <small>Included</small>
              </div>
            </div>

            <div className="included-row">
              <span>♥</span>
              <div>
                <strong>Handwritten signature + heart</strong>
                <small>Included</small>
              </div>
            </div>
          </div>
        </div>

        <aside className="typewriter-preview">
          <div className="preview-heading">
            <span className="preview-dot" />
            <div>
              <h3>Live Typewriter Preview</h3>
              <p>{isPreviewing ? "Your letter is ready" : "Ready to type"}</p>
            </div>
          </div>

          <div className="typewriter-machine">
            <div className="machine-paper">
              <div className="paper-brand">PITARA</div>

              <p className="paper-recipient">
                {recipient ? `For ${recipient},` : "For my dearest,"}
              </p>

              <h4>{title || "A little something for you..."}</h4>

              <p className="paper-message">
                {isPreviewing
                  ? message
                  : message || "Every love story has its own words..."}
                {!isPreviewing && <span className="typing-cursor">|</span>}
              </p>

              <p className="paper-signature">
                {signature || "Forever yours..."}
                <span>♥</span>
              </p>
            </div>

            <div className="machine-body">
              <div className="machine-slot" />
              <div className="machine-brand">PITARA • NO. 1924</div>
              <div className="machine-keys">
                <span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span><span>U</span><span>I</span><span>O</span><span>P</span>
                <span>A</span><span>S</span><span>D</span><span>F</span><span>G</span><span>H</span><span>J</span><span>K</span><span>L</span>
                <span>Z</span><span>X</span><span>C</span><span>V</span><span>B</span><span>N</span><span>M</span>
              </div>
              <div className="machine-base" />
            </div>
          </div>

          <button
            type="button"
            className="preview-button"
            onClick={handlePreview}
          >
            ▶ Preview My Letter
          </button>

          <div className="private-note">
            <span>▣</span>
            <p>Your letter will be shared privately through your Pitara gift QR.</p>
          </div>
        </aside>
      </section>

      <footer className="typewriter-footer">
        <button
          type="button"
          className="save-letter-button"
          onClick={() => alert("Save for Later will be connected to your backend in the next step.")}
        >
          Save for Later
        </button>

        <button
          type="button"
          className="continue-letter-button"
          onClick={handleContinue}
        >
          Continue to Preview →
        </button>
      </footer>
    </main>
  );
}

export default TypewriterLoveLetter;

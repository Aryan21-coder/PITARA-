import { useState } from "react";

function LoveLetter({ onBack, onNext }) {
  const [recipient, setRecipient] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [signature, setSignature] = useState("");

  const handleContinue = () => {
    if (!recipient.trim()) {
      alert("Please enter the recipient's name.");
      return;
    }

    if (!message.trim()) {
      alert("Please write your love letter.");
      return;
    }

    onNext(message.trim());
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    border: "1px solid #d8c8b5",
    borderRadius: "10px",
    background: "#fffdf9",
    color: "#392a25",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "9px",
    color: "#392a25",
    fontWeight: "600",
    fontSize: "14px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f3e9",
        padding: "35px 20px 60px",
        color: "#392a25",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            border: "none",
            background: "transparent",
            color: "#873d4b",
            cursor: "pointer",
            fontSize: "15px",
            marginBottom: "35px",
          }}
        >
          ← Back
        </button>

        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <p
            style={{
              fontSize: "28px",
              fontWeight: "bold",
              letterSpacing: "3px",
              marginBottom: "8px",
            }}
          >
            PITARA<span style={{ color: "#873d4b" }}>.</span>
          </p>

          <p style={{ color: "#9b7770", fontSize: "13px" }}>
            Little things, deeply felt.
          </p>

          <h1
            style={{
              fontSize: "clamp(32px, 6vw, 48px)",
              fontWeight: "normal",
              margin: "35px 0 12px",
            }}
          >
            A Letter From Your Heart
          </h1>

          <p style={{ color: "#806e65", lineHeight: "1.7" }}>
            Some feelings deserve more than a message.
            Write something they can keep forever.
          </p>
        </div>

        <div
          style={{
            background: "#fffdf9",
            border: "1px solid #e4d8c9",
            borderRadius: "18px",
            padding: "clamp(20px, 5vw, 38px)",
            boxShadow: "0 12px 35px rgba(57,42,37,0.06)",
          }}
        >
          <h2 style={{ fontSize: "23px", marginTop: 0 }}>
            Compose Your Letter
          </h2>

          <p style={{ color: "#9b7770", fontSize: "13px" }}>
            Typed word by word when your partner opens their gift.
          </p>

          <div style={{ marginTop: "28px" }}>
            <label style={labelStyle}>Recipient's name</label>
            <input
              style={inputStyle}
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Who is this letter for?"
            />
          </div>

          <div style={{ marginTop: "22px" }}>
            <label style={labelStyle}>Letter title</label>
            <input
              style={inputStyle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A little something for you..."
            />
          </div>

          <div style={{ marginTop: "22px" }}>
            <label style={labelStyle}>Your letter</label>
            <textarea
              style={{
                ...inputStyle,
                minHeight: "230px",
                resize: "vertical",
                lineHeight: "1.8",
              }}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="My dearest,&#10;&#10;Every love story has its own words..."
            />

            <p
              style={{
                textAlign: "right",
                color: "#a58e81",
                fontSize: "12px",
              }}
            >
              {message.length} / 2,000 characters
            </p>
          </div>

          <div style={{ marginTop: "22px" }}>
            <label style={labelStyle}>Your signature</label>
            <input
              style={inputStyle}
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              placeholder="Forever yours..."
            />
          </div>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              background: "#f8f3e9",
              borderRadius: "12px",
            }}
          >
            <p
              style={{
                color: "#873d4b",
                fontSize: "12px",
                letterSpacing: "1px",
              }}
            >
              YOUR LETTER PREVIEW
            </p>

            <h3 style={{ fontWeight: "normal", fontSize: "23px" }}>
              {title || "A little something for you..."}
            </h3>

            <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
              {message || "Your beautiful words will appear here..."}
            </p>

            <p
              style={{
                fontFamily: "cursive",
                fontSize: "23px",
                color: "#873d4b",
              }}
            >
              {signature || "Forever yours..."} ♡
            </p>
          </div>

          <button
            onClick={handleContinue}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "28px",
              border: "none",
              borderRadius: "30px",
              background: "#873d4b",
              color: "white",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Continue to Preview →
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoveLetter;

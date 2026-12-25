
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ImagePlus,
  Heart,
  CalendarDays,
  BookHeart,
  X,
  Save,
  Sparkles,
} from "lucide-react";

import { createMemory } from "../services/api";
import "../styles/CreateMemory.css";

const categories = [
  { value: "special", label: "Special Moments", emoji: "✨" },
  { value: "letters", label: "Love Letters", emoji: "💌" },
  { value: "photos", label: "Photos & Memories", emoji: "📸" },
  { value: "gifts", label: "Received Gifts", emoji: "🎁" },
  { value: "voice", label: "Voice Notes", emoji: "🎙️" },
  { value: "anniversaries", label: "Anniversaries", emoji: "💍" },
  { value: "surprises", label: "Special Surprises", emoji: "🌷" },
];

function CreateMemory({ onBack, onSaved }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("special");
  const [memoryDate, setMemoryDate] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(photo);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please choose an image smaller than 5 MB.");
      return;
    }

    setError("");
    setPhoto(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a memory title.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("category", category);
    formData.append("is_favorite", String(isFavorite));

    if (memoryDate) {
      formData.append("memory_date", memoryDate);
    }

    if (photo) {
      formData.append("photo", photo);
    }

    try {
      setLoading(true);

      const response = await createMemory(formData);

      if (response.success === false) {
        throw new Error(response.message || "Could not save your memory.");
      }

      alert("Your memory has been saved in Pitara! ❤️");
      onSaved?.();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="create-memory-page">
      <div className="create-memory-container">

        <button className="memory-back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Memories
        </button>

        <header className="create-memory-heading">
          <div className="memory-heading-icon">
            <BookHeart size={30} />
          </div>

          <span className="memory-eyebrow">
            YOUR LITTLE WORLD OF MEMORIES
          </span>

          <h1>Save a Beautiful Moment</h1>

          <p>
            Some moments deserve to stay forever.
            Keep them safe inside your Pitara.
          </p>
        </header>

        <form className="create-memory-card" onSubmit={handleSubmit}>

          <div className="memory-form-top">
            <div>
              <span className="memory-small-label">NEW MEMORY</span>
              <h2>A moment to remember</h2>
            </div>
            <Sparkles size={25} />
          </div>

          <div className="memory-field">
            <label htmlFor="memory-title">Memory title *</label>
            <input
              id="memory-title"
              type="text"
              placeholder="e.g. Our first date ❤️"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={150}
              required
            />
          </div>

          <div className="memory-field">
            <label htmlFor="memory-description">Your story</label>
            <textarea
              id="memory-description"
              placeholder="Write about this beautiful moment..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>

          <div className="memory-field">
            <label>Choose a category</label>

            <div className="memory-category-grid">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={`memory-category-option ${
                    category === item.value ? "selected" : ""
                  }`}
                  onClick={() => setCategory(item.value)}
                >
                  <span>{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="memory-field">
            <label htmlFor="memory-date">Date of memory</label>

            <div className="memory-date-input">
              <CalendarDays size={19} />
              <input
                id="memory-date"
                type="date"
                value={memoryDate}
                onChange={(e) => setMemoryDate(e.target.value)}
              />
            </div>
          </div>

          <div className="memory-field">
            <label>Attach a photograph</label>

            <label className="memory-upload-area">
              {preview ? (
                <div className="memory-preview-wrapper">
                  <img src={preview} alt="Memory preview" />
                  <span>Choose another photo</span>
                </div>
              ) : (
                <>
                  <ImagePlus size={35} />
                  <strong>Upload your memory photo</strong>
                  <span>JPG, PNG or WEBP · Maximum 5 MB</span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                hidden
              />
            </label>

            {photo && (
              <button
                type="button"
                className="memory-remove-photo"
                onClick={() => setPhoto(null)}
              >
                <X size={15} />
                Remove photo
              </button>
            )}
          </div>

          <button
            type="button"
            className={`memory-favorite-toggle ${
              isFavorite ? "active" : ""
            }`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart
              size={19}
              fill={isFavorite ? "currentColor" : "none"}
            />
            {isFavorite
              ? "Added to your favourite memories"
              : "Add to favourite memories"}
          </button>

          {error && (
            <div className="memory-form-error">{error}</div>
          )}

          <button
            type="submit"
            className="memory-save-btn"
            disabled={loading}
          >
            <Save size={19} />
            {loading ? "Saving your memory..." : "Save to My Memories"}
          </button>

          <p className="memory-private-note">
            <Heart size={13} />
            Your memories are saved privately to your account.
          </p>

        </form>
      </div>
    </main>
  );
}

export default CreateMemory;

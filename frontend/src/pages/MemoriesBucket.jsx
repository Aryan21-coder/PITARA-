
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Heart,
  Trash2,
  Share2,
  BookOpen,
  Image,
  Calendar,
  Gift,
  Mail,
  Mic,
  Sparkles,
  Loader2,
} from "lucide-react";

import {
  getMemories,
  deleteMemory,
  updateMemory,
  shareMemory,
} from "../services/api";

import "../styles/MemoriesBucket.css";

function MemoriesBucket({ onBack, onCreateMemory }) {
  const [memories, setMemories] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadMemories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMemories();
      setMemories(response.memories || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your memories. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMemories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this memory?")) {
      return;
    }

    try {
      await deleteMemory(id);
      setMemories((previous) =>
        previous.filter((memory) => memory.id !== id)
      );
      setMessage("Memory deleted successfully.");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Could not delete memory."
      );
    }
  };

  const handleFavorite = async (memory) => {
    try {
      const nextValue = !memory.is_favorite;

      await updateMemory(memory.id, {
        is_favorite: nextValue,
      });

      setMemories((previous) =>
        previous.map((item) =>
          item.id === memory.id
            ? { ...item, is_favorite: nextValue }
            : item
        )
      );
    } catch (err) {
      setMessage("Could not update favourite.");
    }
  };

  const handleShare = async (memory) => {
    try {
      const response = await shareMemory(memory.id);

      setMemories((previous) =>
        previous.map((item) =>
          item.id === memory.id
            ? { ...item, is_shared: response.is_shared }
            : item
        )
      );

      if (response.share_url && response.is_shared) {
        await navigator.clipboard.writeText(response.share_url);
        setMessage("Memory sharing link copied!");
      } else {
        setMessage("Memory sharing turned off.");
      }
    } catch (err) {
      setMessage("Could not update sharing settings.");
    }
  };

  const categories = [
    { id: "all", label: "All Memories", icon: BookOpen },
    { id: "special", label: "Special Moments", icon: Heart },
    { id: "letters", label: "Love Letters", icon: Mail },
    { id: "photos", label: "Photos", icon: Image },
    { id: "gifts", label: "Gifts", icon: Gift },
    { id: "voice", label: "Voice Notes", icon: Mic },
    { id: "anniversaries", label: "Anniversaries", icon: Calendar },
    { id: "surprises", label: "Surprises", icon: Sparkles },
  ];

  const filteredMemories = memories.filter((memory) => {
    const matchesSearch =
      memory.title?.toLowerCase().includes(search.toLowerCase()) ||
      memory.description?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "favorites"
        ? memory.is_favorite
        : memory.category === filter);

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="memories-page">
      <header className="memories-header">
        <button className="memories-back" onClick={onBack}>
          <ArrowLeft size={19} />
          Back
        </button>

        <div className="memories-brand">PITARA</div>

        <div className="memories-header-icon">
          <Heart size={20} />
        </div>
      </header>

      <section className="memories-hero">
        <span className="memories-eyebrow">
          <Sparkles size={15} /> YOUR LITTLE WORLD
        </span>

        <h1>Your Memories Bucket</h1>

        <p>
          Every little moment, every love note, every surprise —
          all the beautiful pieces of your story in one place.
        </p>

        <button
          className="memories-create-btn"
          onClick={onCreateMemory}
        >
          <Plus size={19} />
          Save a Memory
        </button>
      </section>

      <section className="memories-content">
        <div className="memories-toolbar">
          <div>
            <h2>Your Collection</h2>
            <p>{memories.length} beautiful memories saved</p>
          </div>

          <div className="memories-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search memories..."
            />
          </div>
        </div>

        <nav className="memories-filters">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={filter === id ? "active" : ""}
              onClick={() => setFilter(id)}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}

          <button
            className={filter === "favorites" ? "active" : ""}
            onClick={() => setFilter("favorites")}
          >
            <Heart size={16} />
            Favourites
          </button>
        </nav>

        {message && (
          <div className="memories-message">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        {loading ? (
          <div className="memories-state">
            <Loader2 className="memories-spinner" size={30} />
            <p>Opening your memories...</p>
          </div>
        ) : error ? (
          <div className="memories-state">
            <p>{error}</p>
            <button onClick={loadMemories}>Try Again</button>
          </div>
        ) : filteredMemories.length === 0 ? (
          <div className="memories-empty">
            <div className="memories-empty-icon">
              <Heart size={35} />
            </div>

            <h3>No memories found yet</h3>

            <p>
              Your story deserves to be remembered.
              Save your first special moment here.
            </p>

            <button
              className="memories-create-btn"
              onClick={onCreateMemory}
            >
              <Plus size={18} />
              Create Your First Memory
            </button>
          </div>
        ) : (
          <div className="memories-grid">
            {filteredMemories.map((memory) => (
              <article className="memory-card" key={memory.id}>
                {memory.photo ? (
                  <img
                    className="memory-photo"
                    src={memory.photo}
                    alt={memory.title}
                  />
                ) : (
                  <div className="memory-photo-placeholder">
                    <Heart size={35} />
                  </div>
                )}

                <div className="memory-card-content">
                  <div className="memory-card-top">
                    <span className="memory-category">
                      {memory.category}
                    </span>

                    <button
                      className={`memory-icon-btn ${
                        memory.is_favorite ? "is-favorite" : ""
                      }`}
                      onClick={() => handleFavorite(memory)}
                      title="Toggle favourite"
                    >
                      <Heart
                        size={19}
                        fill={memory.is_favorite ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <h3>{memory.title}</h3>

                  <p>{memory.description}</p>

                  <div className="memory-card-date">
                    <Calendar size={14} />
                    {memory.memory_date || "A special day"}
                  </div>

                  <div className="memory-card-actions">
                    <button onClick={() => handleShare(memory)}>
                      <Share2 size={16} />
                      {memory.is_shared ? "Unshare" : "Share"}
                    </button>

                    <button
                      className="memory-delete-btn"
                      onClick={() => handleDelete(memory.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="memories-footer">
        Made with love, saved with Pitara <Heart size={14} />
      </footer>
    </main>
  );
}

export default MemoriesBucket;

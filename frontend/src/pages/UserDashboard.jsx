
import "../styles/UserDashboard.css";

function UserDashboard({ user, onLogout, onOpenMemories }) {
  const displayName = user?.full_name || "Your beautiful story";

  return (
    <main className="user-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="dashboard-heart">♥</span>
          <div>
            <h2>PITARA</h2>
            <p>Little things, deeply felt.</p>
          </div>
        </div>

        <button className="dashboard-logout" onClick={onLogout}>
          Log out
        </button>
      </header>

      <section className="dashboard-welcome">
        <p className="dashboard-eyebrow">YOUR PRIVATE KEEPSAKE</p>
        <h1>Welcome, {displayName} ❤️</h1>
        <p>Your beautiful memories are waiting for you.</p>
        <p>{user?.email || ""}</p>
      </section>

      <section className="dashboard-stats">
        <div className="dashboard-stat">
          <span>♡</span>
          <h3>0</h3>
          <p>Saved Memories</p>
        </div>

        <div className="dashboard-stat">
          <span>🎁</span>
          <h3>0</h3>
          <p>Received Gifts</p>
        </div>

        <div className="dashboard-stat">
          <span>✉</span>
          <h3>0</h3>
          <p>Love Letters</p>
        </div>
      </section>

      <section className="dashboard-memory">
        <div>
          <p className="dashboard-eyebrow">YOUR DIGITAL SCRAPBOOK</p>
          <h2>Memories Bucket</h2>
          <p>
            Keep your photographs, letters and special moments
            together in one private place.
          </p>
        </div>

        <button onClick={onOpenMemories}>
          Open My Memories →
        </button>
      </section>
    </main>
  );
}

export default UserDashboard;

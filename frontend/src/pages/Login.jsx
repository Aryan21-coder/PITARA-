
import { useState } from "react";
import {
  Heart,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import "../styles/Login.css";

function Login({ onLogin, onSignup, onForgotPassword }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      // Authentication will be connected to Django JWT API.
      await onLogin?.({
        email,
        password,
        rememberMe,
      });

    } catch (err) {
      setError(
        err?.response?.data?.detail ||
        err?.message ||
        "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pitara-auth-page">

      <header className="pitara-auth-header">
        <div className="pitara-brand">
          <div className="pitara-brand-icon">
            <Heart fill="currentColor" size={19} />
          </div>

          <div className="pitara-brand-name">
            <span>PITARA</span>
            <small>Little things, deeply felt.</small>
          </div>
        </div>

        <span className="pitara-auth-label">
          Memories Bucket
        </span>
      </header>

      <main className="pitara-login-card">

        {/* Left illustration panel */}

        <section className="pitara-login-visual">

          <div>
            <span className="pitara-private-label">
              Your Private Keepsake
            </span>

            <h2>
              Every little moment,
              <br />
              kept close.
            </h2>

            <p>
              Revisit handwritten love letters, quiet Sunday
              photos, and cherished Pitara gifts in your
              shared couple's album.
            </p>
          </div>

          <div className="pitara-flower-frame">
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
              alt="Beautiful pink flowers"
            />
          </div>

          <div className="pitara-visual-caption">
            A little home for your beautiful memories.
          </div>

        </section>

        {/* Right login panel */}

        <section className="pitara-login-form-section">

          <div className="pitara-login-heading">
            <h1>Welcome Back, Love!</h1>

            <p>
              Your beautiful memories are waiting for you.
            </p>
          </div>

          <form
            className="pitara-login-form"
            onSubmit={handleSubmit}
          >

            <label>Email address</label>

            <div className="pitara-input-wrapper">
              <Mail size={19} />

              <input
                type="email"
                placeholder="ananya@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label>Password</label>

            <div className="pitara-input-wrapper">
              <Lock size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="pitara-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <div className="pitara-login-options">

              <label className="pitara-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>

              <button
                type="button"
                className="pitara-forgot-link"
                onClick={onForgotPassword}
              >
                Forgot password?
              </button>

            </div>

            {error && (
              <div className="pitara-auth-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="pitara-login-button"
              disabled={loading}
            >
              {loading ? "Opening your space..." : "Open My Space"}
              <ArrowRight size={19} />
            </button>

            <div className="pitara-login-divider">
              <span></span>
              <p>or continue with</p>
              <span></span>
            </div>

            <button
              type="button"
              className="pitara-google-button"
              onClick={() => {
                setError("Google login will be connected separately.");
              }}
            >
              <span className="pitara-google-icon">G</span>
              Continue with Google
            </button>

          </form>

          <p className="pitara-signup-text">
            New to Pitara?

            <button
              type="button"
              onClick={onSignup}
            >
              Create an Account.
            </button>
          </p>

        </section>

      </main>

      <footer className="pitara-auth-footer">
        Made with love, for memories that last forever. ❤️
      </footer>

    </div>
  );
}

export default Login;

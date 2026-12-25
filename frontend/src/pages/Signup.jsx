import { useState } from "react";
import {
  Heart,
  Camera,
  Eye,
  EyeOff,
  ArrowRight,
  ImagePlus,
} from "lucide-react";

import "../styles/Signup.css";

function Signup({ onSignup, onLogin }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Profile photo must be smaller than 5 MB.");
      return;
    }

    setProfilePhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.mobileNumber && !/^[0-9]{10}$/.test(form.mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.agreeToTerms) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    if (!onSignup) {
      setError("Signup is not connected yet.");
      return;
    }

    try {
      setLoading(true);

      await onSignup({
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        mobile_number: form.mobileNumber.trim(),
        password: form.password,
        confirm_password: form.confirmPassword,
        profile_photo: profilePhoto,
      });
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          err?.response?.data?.email?.[0] ||
          err?.message ||
          "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <header className="signup-header">
        <div className="signup-brand">
          <div className="signup-brand-icon">
            <Heart size={19} fill="currentColor" />
          </div>

          <div>
            <h2>PITARA</h2>
            <p>Little things, deeply felt.</p>
          </div>
        </div>

        <span className="signup-header-tag">Create Account</span>
      </header>

      <main className="signup-card">
        {/* Left decorative section */}
        <section className="signup-visual">
          <div>
            <span className="signup-eyebrow">Digital Treasure Box</span>

            <h1>A quiet place for your love story.</h1>

            <p>
              Preserve every Pitara gift, anniversary photograph, and
              late-night letter in one private sanctuary.
            </p>
          </div>

          <div className="signup-flower-image">
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
              alt="Beautiful soft pink flowers"
            />

            <div className="signup-image-caption">
              <Heart size={16} fill="currentColor" />
              Every moment deserves to be remembered.
            </div>
          </div>

          <div className="signup-visual-footer">
            <span>Made with love</span>
            <Heart size={15} fill="currentColor" />
            <span>For your forever memories</span>
          </div>
        </section>

        {/* Signup form */}
        <section className="signup-form-section">
          <div className="signup-heading">
            <h2>Start Your Beautiful Story</h2>
            <p>
              Create your personal space to save every little moment that
              matters.
            </p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            {/* Profile photo */}
            <div className="signup-photo-box">
              <div className="signup-photo-preview">
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile preview" />
                ) : (
                  <Camera size={23} />
                )}
              </div>

              <div className="signup-photo-text">
                <strong>Profile photo (optional)</strong>
                <span>Add a warm portrait for your scrapbook.</span>
              </div>

              <label className="signup-upload-button">
                <ImagePlus size={15} />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </label>
            </div>

            {/* Name and email */}
            <div className="signup-input-grid">
              <label className="signup-field">
                <span>Full name</span>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="signup-field">
                <span>Email address</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            {/* Mobile number - additional container */}
            <label className="signup-field signup-mobile-field">
              <span>Mobile number</span>

              <div className="signup-phone-input">
                <span className="signup-country-code">+91</span>

                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="Enter your 10-digit mobile number"
                  value={form.mobileNumber}
                  onChange={(event) => {
                    const digits = event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);

                    setForm((previous) => ({
                      ...previous,
                      mobileNumber: digits,
                    }));
                  }}
                  autoComplete="tel-national"
                  inputMode="numeric"
                  maxLength={10}
                  required
                />
              </div>
            </label>

            {/* Password and confirm password */}
            <div className="signup-input-grid">
              <label className="signup-field">
                <span>Password</span>

                <div className="signup-password-input">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              <label className="signup-field">
                <span>Confirm password</span>

                <div className="signup-password-input">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>
            </div>

            {/* Terms */}
            <label className="signup-terms">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={form.agreeToTerms}
                onChange={handleChange}
              />

              <span>
                I agree to Pitara’s{" "}
                <a href="/terms">Terms & Conditions</a> and private keepsake
                policy.
              </span>
            </label>

            {error && <p className="signup-error">{error}</p>}

            <button
              type="submit"
              className="signup-submit-button"
              disabled={loading}
            >
              {loading ? "Creating your account..." : "Create My Account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="signup-login-text">
            Already have an account?
            <button type="button" onClick={onLogin}>
              Log in here.
            </button>
          </p>
        </section>
      </main>
    </div>
  );
}

export default Signup;
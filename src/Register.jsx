
import { useState } from "react";

function Register({ onBack, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Registration is not connected to the OMarket server yet.");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img
          src="/omarket-logo.jpg"
          alt="OMarket Logo"
          className="auth-logo"
        />

        <h1>Create Account</h1>
        <p>Join OMarket today</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
           
<button
  type="button"
  className="password-toggle"
  onClick={() => setShowPassword(!showPassword)}
  aria-label={showPassword ? "Hide password" : "Show password"}
>
  {showPassword ? (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c5 0 8.5 4.5 9 7-.2 1-1 2.2-2.1 3.3" />
      <path d="M6.2 6.2C4.4 7.4 3.3 9.2 3 12c.5 2.5 4 7 9 7 1.2 0 2.3-.3 3.3-.7" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )}
</button>

          </div>

       
<label>Confirm Password</label>
<div className="password-field">
  <input
    type={showConfirmPassword ? "text" : "password"}
    placeholder="Confirm your password"
    value={confirmPassword}
    onChange={(event) => setConfirmPassword(event.target.value)}
    minLength={8}
    required
  />

  <button
    type="button"
    className="password-toggle"
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
  >
    {showConfirmPassword ? (
      <span>🙈</span>
    ) : (
      <span>👁</span>
    )}
  </button>
</div>

          <button type="submit" className="btn btn-primary auth-submit">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onLogin}>
            Login
          </button>
        </p>

        <button className="back-button" onClick={onBack}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Register;

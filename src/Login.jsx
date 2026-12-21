
import { useState } from "react";

function Login({ onBack, onCreateAccount, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    alert("Login is not connected to the OMarket server yet.");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img
          src="/omarket-logo.jpg"
          alt="OMarket Logo"
          className="auth-logo"
        />

        <h1>Welcome Back</h1>
        <p>Login to your OMarket account</p>

        <form onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>

          <div className="forgot-password-link">
            <button
              type="button"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="btn btn-primary auth-submit">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onCreateAccount}>
            Create Account
          </button>
        </p>

        <button className="back-button" onClick={onBack}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Login;

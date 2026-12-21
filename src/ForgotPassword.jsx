
function ForgotPassword({ onBack, onLogin }) {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Password reset is not connected to the OMarket server yet.");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img
          src="/omarket-logo.jpg"
          alt="OMarket Logo"
          className="auth-logo"
        />

        <h1>Forgot Password?</h1>
        <p>Enter your email address to reset your password.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your registered email"
            required
          />

          <button type="submit" className="btn btn-primary auth-submit">
            Send Reset Link
          </button>
        </form>

        <p className="auth-switch">
          Remember your password?{" "}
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

export default ForgotPassword;

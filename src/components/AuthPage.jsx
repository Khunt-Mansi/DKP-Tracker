import { useState } from "react";
import { Droplets, Lock, Mail, Sparkles } from "lucide-react";
import { signIn, signUp } from "../services/authService";

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      if (mode === "login") {
        await signIn(email.trim(), password);
        onAuthSuccess();
      } else {
        await signUp(email.trim(), password);
        setMessage("Account created. Please check email if confirmation is enabled.");
      }
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="auth-visual">
          <div className="hero-orb">
            <Droplets size={52} />
          </div>
          <p className="eyebrow">Private Tracker</p>
          <h1>Drashti’s Hydration</h1>
          <p className="auth-description">
            A small daily habit tracker with secure login, private history, weekly insights, and cute motivation.
          </p>

          <div className="auth-feature">
            <Sparkles size={18} />
            <span>Personal details are hidden from the dashboard.</span>
          </div>
        </div>

        <form className="login-panel" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">{mode === "login" ? "Welcome back" : "Create access"}</p>
            <h2>{mode === "login" ? "Login to continue" : "Create account"}</h2>
          </div>

          <label className="field">
            <span>Email</span>
            <div className="input-wrap">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </label>

          <label className="field">
            <span>Password</span>
            <div className="input-wrap">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={6}
                required
              />
            </div>
          </label>

          {message && <div className="form-message">{message}</div>}

          <button className="primary-button" type="submit" disabled={busy}>
            {busy ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
          </button>

          <button
            className="link-button"
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setMessage("");
            }}
          >
            {mode === "login" ? "New here? Create account" : "Already have account? Login"}
          </button>
        </form>
      </section>
    </main>
  );
}

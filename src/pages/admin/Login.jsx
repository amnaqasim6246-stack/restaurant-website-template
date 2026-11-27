import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { DEMO_ADMIN } from "../../data/seed";
import { useStore } from "../../context/StoreContext.jsx";

export default function AdminLogin() {
  const { signedIn, signIn } = useStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (signedIn) return <Navigate to="/admin" replace />;

  function onSubmit(event) {
    event.preventDefault();
    if (username.trim() === DEMO_ADMIN.username && password === DEMO_ADMIN.password) {
      signIn();
      return;
    }
    setError("Those demo credentials were not recognised. Use demo / demo123.");
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={onSubmit}>
        <p className="eyebrow" style={{ color: "var(--ember-deep)" }}>
          Demo admin
        </p>
        <h1>Sign in to manage the menu</h1>
        <p className="banner">
          This is a <strong>demo login</strong> for the template. It is not a real account. Use
          username <strong>demo</strong> and password <strong>demo123</strong>. Credentials are
          checked in the browser only, and menu changes are saved to localStorage on this device.
        </p>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button className="btn btn-primary" type="submit">
            Sign in
          </button>
          <Link className="btn btn-outline" to="/">
            Back to the site
          </Link>
        </div>
      </form>
    </div>
  );
}

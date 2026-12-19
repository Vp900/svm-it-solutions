import React from 'react';
import HrPortal from './HrPortal';
import './hrPortal.css';

const ADMIN_SESSION_KEY = 'svm_admin_authenticated_v1';
const VALID_USER = 'admin';
const VALID_PASS = 'Admin@1234';

export default function AdminAuth() {
  const [authenticated, setAuthenticated] = React.useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
  );
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  function handleLogin(event) {
    event.preventDefault();
    if (username.trim() === VALID_USER && password === VALID_PASS) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setAuthenticated(true);
      setError('');
    } else {
      setError('Invalid username or password. Please try again.');
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthenticated(false);
    setUsername('');
    setPassword('');
  }

  if (authenticated) {
    return <HrPortal onLogout={handleLogout} />;
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <img src="/svm-it-solutions-logo.png" alt="SVM IT Solutions" />
          <div>
            <span className="hr-badge">ADMIN PORTAL</span>
            <h1>SVM IT Solutions</h1>
          </div>
        </div>
        <p className="admin-login-sub">
          Sign in to access the HR Letter Generator, Internship Certificates, and Saved Employee Records.
        </p>

        <form className="admin-login-form" onSubmit={handleLogin}>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
          </label>

          {error && <div className="admin-login-error" role="alert">{error}</div>}

          <button type="submit" className="hr-print-btn">
            Sign In to HR Portal
          </button>
        </form>

        <div className="admin-login-footer">
          <a href="/" onClick={(e) => { if (window.location.pathname === '/admin') return; e.preventDefault(); window.location.hash = '#home'; }}>
            ← Back to SVM IT Solutions Website
          </a>
        </div>
      </div>
    </div>
  );
}

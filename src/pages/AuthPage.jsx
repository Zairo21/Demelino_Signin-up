import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0a0a0f;
    min-height: 100vh;
    color: #e8e8f0;
  }

  .auth-root {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
  }

  /* Left Panel */
  .auth-panel-left {
    background: linear-gradient(135deg, #0f0f1a 0%, #12121f 50%, #0a0a14 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px;
    position: relative;
    overflow: hidden;
  }

  .auth-panel-left::before {
    content: '';
    position: absolute;
    top: -120px;
    left: -120px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(99, 60, 255, 0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  .auth-panel-left::after {
    content: '';
    position: absolute;
    bottom: -80px;
    right: -80px;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(0, 210, 190, 0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1;
  }

  .brand-icon {
    width: 38px;
    height: 38px;
    background: linear-gradient(135deg, #633cff, #00d2be);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 800;
    color: #fff;
    font-family: 'Syne', sans-serif;
  }

  .brand-name {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 18px;
    letter-spacing: 0.04em;
    color: #e8e8f0;
  }

  .left-content {
    z-index: 1;
  }

  .left-headline {
    font-family: 'Syne', sans-serif;
    font-size: 52px;
    font-weight: 800;
    line-height: 1.05;
    color: #f0f0fa;
    margin-bottom: 20px;
    letter-spacing: -0.02em;
  }

  .left-headline span {
    background: linear-gradient(90deg, #633cff, #00d2be);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .left-sub {
    font-size: 16px;
    font-weight: 300;
    color: #8888a8;
    line-height: 1.7;
    max-width: 340px;
  }

  .left-stats {
    display: flex;
    gap: 40px;
    z-index: 1;
  }

  .stat-item {}

  .stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 700;
    color: #e8e8f0;
  }

  .stat-label {
    font-size: 12px;
    color: #5a5a7a;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-top: 2px;
  }

  /* Grid decoration */
  .grid-decoration {
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    pointer-events: none;
    opacity: 0.04;
    background-image:
      linear-gradient(#ffffff 1px, transparent 1px),
      linear-gradient(90deg, #ffffff 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* Right Panel */
  .auth-panel-right {
    background: #0d0d16;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 48px;
    position: relative;
  }

  .auth-card {
    width: 100%;
    max-width: 420px;
    animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .auth-tabs {
    display: flex;
    background: rgba(255,255,255,0.04);
    border-radius: 12px;
    padding: 4px;
    margin-bottom: 36px;
    border: 1px solid rgba(255,255,255,0.06);
  }

  .auth-tab {
    flex: 1;
    padding: 10px;
    border: none;
    background: transparent;
    color: #5a5a7a;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border-radius: 9px;
    transition: all 0.25s ease;
  }

  .auth-tab.active {
    background: linear-gradient(135deg, #633cff, #4a2ecf);
    color: #fff;
    box-shadow: 0 4px 16px rgba(99, 60, 255, 0.35);
  }

  .form-title {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 6px;
    color: #f0f0fa;
  }

  .form-sub {
    font-size: 14px;
    color: #5a5a7a;
    margin-bottom: 32px;
    font-weight: 300;
  }

  .form-sub a {
    color: #7c5cfc;
    text-decoration: none;
  }

  .form-group {
    margin-bottom: 18px;
  }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: #8888a8;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }

  .form-input {
    width: 100%;
    padding: 13px 16px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: #e8e8f0;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 400;
    outline: none;
    transition: all 0.2s ease;
  }

  .form-input::placeholder { color: #3a3a5a; }

  .form-input:focus {
    border-color: rgba(99, 60, 255, 0.5);
    background: rgba(99, 60, 255, 0.06);
    box-shadow: 0 0 0 3px rgba(99, 60, 255, 0.12);
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .forgot-link {
    display: block;
    text-align: right;
    font-size: 12px;
    color: #7c5cfc;
    text-decoration: none;
    margin-top: -10px;
    margin-bottom: 18px;
    cursor: pointer;
  }

  .forgot-link:hover { color: #a080ff; }

  .btn-primary {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #633cff, #4a2ecf);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 20px rgba(99, 60, 255, 0.3);
    letter-spacing: 0.01em;
    margin-bottom: 24px;
  }

  .btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 28px rgba(99, 60, 255, 0.45);
  }

  .btn-primary:active { transform: translateY(0); }

  .divider {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
  }

  .divider-line {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.07);
  }

  .divider-text {
    font-size: 12px;
    color: #3a3a5a;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .social-btns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .btn-social {
    padding: 11px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    color: #8888a8;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .btn-social:hover {
    background: rgba(255,255,255,0.07);
    color: #e8e8f0;
    border-color: rgba(255,255,255,0.12);
  }

  .success-msg {
    padding: 12px 16px;
    background: rgba(0, 210, 190, 0.1);
    border: 1px solid rgba(0, 210, 190, 0.25);
    border-radius: 10px;
    color: #00d2be;
    font-size: 13px;
    margin-bottom: 20px;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .auth-root { grid-template-columns: 1fr; }
    .auth-panel-left { display: none; }
    .auth-panel-right { padding: 32px 24px; }
  }
`;

export default function AuthPage() {
  const [tab, setTab] = useState("login");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", firstName: "", lastName: "", confirm: "" });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const switchTab = (t) => {
    setTab(t);
    setSubmitted(false);
    setForm({ email: "", password: "", firstName: "", lastName: "", confirm: "" });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="auth-root">
        {/* Left Panel */}
        <div className="auth-panel-left">
          <div className="grid-decoration" />
          <div className="brand">
            <div className="brand-icon">D</div>
            <span className="brand-name">Demelino</span>
          </div>
          <div className="left-content">
            <h1 className="left-headline">
              Build something<br /><span>remarkable.</span>
            </h1>
            <p className="left-sub">
              Join thousands of developers shipping faster with tools built for the modern web.
            </p>
          </div>
          <div className="left-stats">
            <div className="stat-item">
              <div className="stat-num">12k+</div>
              <div className="stat-label">Developers</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">4.9★</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="auth-panel-right">
          <div className="auth-card">
            <div className="auth-tabs">
              <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => switchTab("login")}>Sign In</button>
              <button className={`auth-tab ${tab === "signup" ? "active" : ""}`} onClick={() => switchTab("signup")}>Create Account</button>
            </div>

            {submitted && (
              <div className="success-msg">
                {tab === "login" ? "✓ Welcome back! Redirecting you..." : "✓ Account created! Check your email."}
              </div>
            )}

            <h2 className="form-title">{tab === "login" ? "Welcome back" : "Get started"}</h2>
            <p className="form-sub">
              {tab === "login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <a onClick={() => switchTab(tab === "login" ? "signup" : "login")}>
                {tab === "login" ? "Sign up free" : "Sign in"}
              </a>
            </p>

            <form onSubmit={submit}>
              {tab === "signup" && (
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input className="form-input" name="firstName" value={form.firstName} onChange={handle} placeholder="Jane" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input className="form-input" name="lastName" value={form.lastName} onChange={handle} placeholder="Doe" required />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handle} placeholder="you@example.com" required />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" name="password" value={form.password} onChange={handle} placeholder="••••••••" required />
              </div>

              {tab === "login" && (
                <a className="forgot-link">Forgot password?</a>
              )}

              {tab === "signup" && (
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <input className="form-input" type="password" name="confirm" value={form.confirm} onChange={handle} placeholder="••••••••" required />
                </div>
              )}

              <button type="submit" className="btn-primary">
                {tab === "login" ? "Sign In →" : "Create Account →"}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">or continue with</span>
              <div className="divider-line" />
            </div>

            <div className="social-btns">
              <button className="btn-social">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button className="btn-social">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
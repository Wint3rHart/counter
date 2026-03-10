"use client"
import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #f5f0eb;
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    background: #f5f0eb;
  }

  .card {
    background: #fff;
    border-radius: 2px;
    box-shadow: 0 2px 40px rgba(0,0,0,0.08);
    width: 100%;
    max-width: 460px;
    overflow: hidden;
  }

  .card-header {
    background: #1a1a2e;
    padding: 36px 40px 30px;
    color: white;
  }

  .card-header .label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #c8a96e;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .card-header h1 {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 400;
    color: #fff;
    line-height: 1.2;
  }

  .section {
    padding: 36px 40px;
  }

  .section + .section {
    border-top: 1px solid #f0ebe4;
  }

  .section-title {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #c8a96e;
    font-weight: 500;
    margin-bottom: 24px;
  }

  /* Counter */
  .counter-display {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .count-value {
    font-family: 'Playfair Display', serif;
    font-size: 72px;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1;
    transition: all 0.15s ease;
  }

  .count-value.changed {
    transform: scale(1.08);
  }

  .counter-btns {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .btn-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1.5px solid #1a1a2e;
    background: transparent;
    font-size: 22px;
    color: #1a1a2e;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s ease;
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    line-height: 1;
  }

  .btn-circle:hover {
    background: #1a1a2e;
    color: #fff;
  }

  .btn-reset {
    width: 100%;
    padding: 10px;
    border: none;
    background: transparent;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #aaa;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: color 0.18s ease;
  }

  .btn-reset:hover { color: #1a1a2e; }

  .counter-bar {
    height: 3px;
    background: #f0ebe4;
    border-radius: 2px;
    margin-top: 4px;
    overflow: hidden;
  }

  .counter-fill {
    height: 100%;
    background: #c8a96e;
    border-radius: 2px;
    transition: width 0.3s ease;
    max-width: 100%;
  }

  /* Form */
  .field {
    margin-bottom: 20px;
  }

  .field label {
    display: block;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #999;
    margin-bottom: 8px;
  }

  .field input {
    width: 100%;
    padding: 12px 0;
    border: none;
    border-bottom: 1.5px solid #e0d9d0;
    background: transparent;
    font-size: 15px;
    font-family: 'DM Sans', sans-serif;
    color: #1a1a2e;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .field input:focus {
    border-bottom-color: #c8a96e;
  }

  .field input::placeholder { color: #ccc; }

  .btn-submit {
    width: 100%;
    padding: 16px;
    background: #1a1a2e;
    color: #fff;
    border: none;
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    margin-top: 8px;
    transition: background 0.2s ease;
  }

  .btn-submit:hover { background: #c8a96e; }

  .toast {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #1a1a2e;
    color: white;
    padding: 14px 28px;
    border-radius: 2px;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;
    white-space: nowrap;
  }

  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState({ show: false, msg: "" });
  const [countChanged, setCountChanged] = useState(false);

  const triggerToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: "" }), 2800);
  };

  const animateCount = (fn) => {
    fn();
    setCountChanged(true);
    setTimeout(() => setCountChanged(false), 150);
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      triggerToast("Please fill in all fields.");
      return;
    }
    triggerToast(`Welcome, ${name}!`);
    setName("");
    setEmail("");
  };

  const barWidth = Math.min(Math.max((count / 20) * 100, 0), 100);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="card">
          <div className="card-header">
            <div className="label">React Demo</div>
            <h1>Interactive<br />Components</h1>
          </div>

          {/* Counter */}
          <div className="section">
            <div className="section-title">Counter</div>
            <div className="counter-display">
              <span className={`count-value${countChanged ? " changed" : ""}`}>
                {count}
              </span>
              <div className="counter-btns">
                <button className="btn-circle" onClick={() => animateCount(() => setCount(c => c + 1))}>+</button>
                <button className="btn-circle" onClick={() => animateCount(() => setCount(c => c - 1))}>−</button>
              </div>
            </div>
            <div className="counter-bar">
              <div className="counter-fill" style={{ width: `${barWidth}%` }} />
            </div>
            <button className="btn-reset" onClick={() => animateCount(() => setCount(0))}>Reset</button>
          </div>

          {/* Form */}
          <div className="section">
            <div className="section-title">Get in Touch</div>
            <div className="field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Jane Smith"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="jane@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <button className="btn-submit" onClick={handleSubmit}>
              Submit →
            </button>
          </div>
        </div>
      </div>

      <div className={`toast${toast.show ? " show" : ""}`}>{toast.msg}</div>
    </>
  );
}
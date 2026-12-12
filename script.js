* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Noto Sans TC", Arial, sans-serif;
  background: linear-gradient(135deg, #fff1eb, #fffaf7);
  color: #222;
}

.container {
  min-height: 100vh;
  padding: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  width: 100%;
  max-width: 720px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 18px 50px rgba(238, 77, 45, 0.18);
}

.badge {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  background: #fff1eb;
  color: #ee4d2d;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 14px;
}

h1 {
  margin: 0 0 10px;
  color: #ee4d2d;
  font-size: 30px;
}

.subtitle {
  margin: 0 0 28px;
  color: #666;
  line-height: 1.7;
}

label {
  display: block;
  margin: 18px 0 8px;
  font-weight: 700;
}

textarea,
input {
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 14px;
  padding: 14px 16px;
  font-size: 16px;
  outline: none;
  background: #fff;
}

textarea {
  height: 170px;
  resize: vertical;
}

textarea:focus,
input:focus {
  border-color: #ee4d2d;
  box-shadow: 0 0 0 3px rgba(238, 77, 45, 0.12);
}

.buttons {
  display: flex;
  gap: 12px;
  margin-top: 22px;
}

button {
  border: none;
  border-radius: 14px;
  padding: 13px 20px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  background: #ee4d2d;
  color: white;
}

button.secondary {
  background: #f1f1f1;
  color: #333;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

#status {
  min-height: 24px;
  margin-top: 18px;
  color: #666;
}

.result-area {
  margin-top: 18px;
}

.result-card {
  background: #fff8f5;
  border: 1px solid #ffd6c8;
  border-radius: 16px;
  padding: 18px;
  margin-bottom: 14px;
  word-break: break-all;
}

.result-card.error {
  background: #fff3f3;
  border-color: #ffb5b5;
}

.result-title {
  font-weight: 700;
  margin-bottom: 8px;
}

.link {
  color: #ee4d2d;
  font-weight: 700;
}

.result-actions {
  display: flex;
  gap: 10px;
  margin-top: 14px;
}

.result-actions button {
  font-size: 14px;
  padding: 10px 14px;
}

#toast {
  position: fixed;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  background: #222;
  color: white;
  padding: 10px 18px;
  border-radius: 999px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}

#toast.show {
  opacity: 1;
}

@media (max-width: 600px) {
  .container {
    padding: 16px;
    align-items: flex-start;
  }

  .card {
    padding: 22px;
    border-radius: 20px;
  }

  h1 {
    font-size: 24px;
  }

  .buttons,
  .result-actions {
    flex-direction: column;
  }

  button {
    width: 100%;
  }
}
.line-btn {
  display: block;
  width: 100%;
  margin-top: 14px;
  padding: 13px 20px;
  border-radius: 14px;
  background: #06c755;
  color: white;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
}

.line-btn:hover {
  opacity: 0.9;
}

.coupon-notice { margin: 0 0 14px; padding: 12px 14px; border: 1px solid #ffd0bf; border-radius: 12px; background: #fff4ee; color: #872c14; line-height: 1.6; }

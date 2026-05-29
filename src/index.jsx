import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
import App from "./App";

/**
 * UTILITY: Loading Screen Logic
 * This project uses a custom loading screen in index.html.
 * These functions update the percentage text and hide the loader when ready.
 */
function setLoaderPercent(value) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  const loader = document.getElementById("initial-loader");
  const span = document.getElementById("initial-loader-percent");
  if (span) span.textContent = `${pct}%`;
  if (loader) {
    loader.setAttribute("aria-valuenow", String(pct));
  }
}

function dismissInitialLoader() {
  const el = document.getElementById("initial-loader");
  if (!el) return;
  el.classList.add("initial-loader--hidden");
  setTimeout(() => el.remove(), 600);
}

// 1. Mount the React Application
const rootEl = document.getElementById("root");
const root = ReactDOM.createRoot(rootEl);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// 2. Simple Loading Animation
// In a real 3D app, assets load in the background. 
// We fake a smooth progress bar for the user experience.
let progress = 0;
const interval = setInterval(() => {
  progress += Math.random() * 10;
  if (progress >= 100) {
    progress = 100;
    clearInterval(interval);
    dismissInitialLoader();
  }
  setLoaderPercent(progress);
}, 150);

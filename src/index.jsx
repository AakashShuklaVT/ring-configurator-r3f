import React from "react";
import ReactDOM from "react-dom/client";
import * as THREE from "three";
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
  setTimeout(() => el.remove(), 800);
}

// 1. REAL ASSET LOADING PROGRESS
// We hook into Three.js DefaultLoadingManager to see actual GLB/HDR progress.
let assetsLoaded = false;
let minTimeElapsed = false;

THREE.DefaultLoadingManager.onProgress = (url, itemsLoaded, itemsTotal) => {
  const progress = (itemsLoaded / itemsTotal) * 100;
  setLoaderPercent(progress);
};

THREE.DefaultLoadingManager.onLoad = () => {
  assetsLoaded = true;
  checkFinished();
};

// 2. Minimum display time (1.5s) to prevent "flicker" on fast connections
setTimeout(() => {
  minTimeElapsed = true;
  checkFinished();
}, 1500);

function checkFinished() {
  if (assetsLoaded && minTimeElapsed) {
    setLoaderPercent(100);
    dismissInitialLoader();
  }
}

// 3. Mount the React Application
const rootEl = document.getElementById("root");
const root = ReactDOM.createRoot(rootEl);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

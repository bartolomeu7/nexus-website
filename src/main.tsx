import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import { guard } from "./lib/guard.mjs";

document.documentElement.classList.add("dark"); // tema escuro e o unico
if (import.meta.env.PROD) guard(); // em desenvolvimento o inspecionar continua liberado

const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// O HTML de cada rota ja vem pre-renderizado no build (SSG): hidrata em vez de recriar.
const root = document.getElementById("root")!;
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, tree);
else ReactDOM.createRoot(root).render(tree);

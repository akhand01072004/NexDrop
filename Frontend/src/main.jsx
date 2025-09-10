import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";   // 👈 import Router
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>   {/* 👈 Wrap your whole app inside BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>
);

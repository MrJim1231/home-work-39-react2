import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import "bootstrap/dist/css/bootstrap.min.css"; // импорт Bootstrap CSS
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // если нужен JS (модальные окна, dropdown и т.д.)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

 import React from "react";
 import { Router, Routes, Route } from "react-router-dom";

import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";   // BrowserRouter ki jagah Router
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);


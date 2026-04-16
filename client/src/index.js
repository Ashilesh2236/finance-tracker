import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";   // ✅ your CSS file
import App from "./App";

// create root
const root = ReactDOM.createRoot(document.getElementById("root"));

// render app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
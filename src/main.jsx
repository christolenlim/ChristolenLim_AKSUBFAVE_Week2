import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const tempatRoot = document.getElementById("root");

const rootReact = ReactDOM.createRoot(tempatRoot);

rootReact.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
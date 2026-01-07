import React from "react";
import ReactDOM from "react-dom/client";
import CalendarApp from "./CalendarApp";
import "./styles/styles.css";
import { Toaster } from "./components/ui/sonner";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CalendarApp />
    <Toaster />
  </React.StrictMode>
);

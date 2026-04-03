import React from "react";
import Navbar from "./components/Navbar";
import FinancialsPage from "./pages/FinancialsPage";
import "./index.css";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        <FinancialsPage />
      </main>
    </div>
  );
}

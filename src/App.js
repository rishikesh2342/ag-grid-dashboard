import React from "react";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  return (
    <div className="app-root">
      <header className="topbar">
        <div className="title">
          <h1>Employees Dashboard</h1>
          <p className="subtitle">AG Grid + React (client-side)</p>
        </div>
      </header>
      <main className="container">
        <Dashboard />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Company Dashboard
      </footer>
    </div>
  );
}

import React, { useState } from "react";
import Homepage from "./components/Homepage";
import Portfolio from "./components/Portfolio";
import "./App.css";

const App = () => {
  const [activeMenu, setActiveMenu] = useState("Home");

  const getPage = () => {
    if (activeMenu === "Home") {
      return <Homepage />;
    } else {
      return <Portfolio />;
    }
  };
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">C</span>
          <div className="logo-text">
            <div className="logo-main">capitalmind</div>
            <div className="logo-sub">premium</div>
          </div>
        </div>

        <nav className="nav-menu">
          <div
            className={`nav-item ${activeMenu === "Home" ? "active" : ""}`}
            onClick={() => setActiveMenu("Home")}
          >
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </div>
          <div
            className={`nav-item ${
              activeMenu === "Portfolios" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Portfolios")}
          >
            <span className="nav-icon">📊</span>
            <span>Portfolios</span>
          </div>
          <div
            className={`nav-item ${
              activeMenu === "Experimentals" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Experimentals")}
          >
            <span className="nav-icon">🧪</span>
            <span>Experimentals</span>
          </div>
          <div
            className={`nav-item ${
              activeMenu === "Slack Archives" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Slack Archives")}
          >
            <span className="nav-icon">💬</span>
            <span>Slack Archives</span>
          </div>
          <div
            className={`nav-item ${
              activeMenu === "Refer a friend" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Refer a friend")}
          >
            <span className="nav-icon">👥</span>
            <span>Refer a friend</span>
          </div>
          <div
            className={`nav-item ${
              activeMenu === "Gift a subscription" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Gift a subscription")}
          >
            <span className="nav-icon">🎁</span>
            <span>Gift a subscription</span>
          </div>
          <div
            className={`nav-item ${activeMenu === "Account" ? "active" : ""}`}
            onClick={() => setActiveMenu("Account")}
          >
            <span className="nav-icon">👤</span>
            <span>Account</span>
          </div>
        </nav>
      </aside>
      {getPage()}
    </div>
  );
};

export default App;

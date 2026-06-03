import { useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import ArticlesPage from "./components/ArticlesPage.jsx";
import ContactPage from "./components/ContactPage.jsx";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [composeSignal, setComposeSignal] = useState(0);

  function openArticles() {
    navigate("/");
  }

  function openContact() {
    navigate("/contact");
  }

  function openCreateArticle() {
    if (location.pathname === "/") {
      setComposeSignal((current) => current + 1);
      return;
    }

    navigate("/", { state: { view: "create" } });
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand-lockup">
          <button type="button" className="logo logo-button" onClick={openArticles}>
            Articly
          </button>

          <nav className="topnav" aria-label="Primary">
            <button
              type="button"
              className={`navlink ${location.pathname === "/" ? "active" : ""}`}
              onClick={openArticles}
            >
              Articles
            </button>
            <button
              type="button"
              className={`navlink ${
                location.pathname === "/contact" ? "active" : ""
              }`}
              onClick={openContact}
            >
              Contact us
            </button>
          </nav>
        </div>

        <button type="button" className="btn primary" onClick={openCreateArticle}>
          Write article
        </button>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <ArticlesPage
              composeSignal={composeSignal}
              onOpenContact={openContact}
            />
          }
        />
        <Route
          path="/contact"
          element={
            <ContactPage
              onBrowseArticles={openArticles}
              onWriteArticle={openCreateArticle}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

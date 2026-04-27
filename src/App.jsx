import { useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Notes from "./pages/Notes";
import Calculator from "./pages/Calculator";
import LinkedList from "./pages/LinkedList";
import Student from "./pages/Student";

const THEME_KEY = "visual-notes-theme";
const THEMES = [
  { id: "neon", label: "Neon" },
  { id: "amber", label: "Amber" },
  { id: "midnight", label: "Midnight" }
];

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const nav = useNavigate();

  if (!token) {
    return (
      <div className="locked-screen">
        <div className="card locked-card">
          <p className="eyebrow">Restricted Zone</p>
          <h2>Sign in to enter your visual vault.</h2>
          <p className="subtitle">This area keeps your notes, pins, and image boards behind a login wall.</p>
          <button className="btn" onClick={() => nav("/")}>Go To Login</button>
        </div>
      </div>
    );
  }

  return children;
}

function ThemeDock({ theme, onChange }) {
  return (
    <div className="theme-inline">
      {THEMES.map((item) => (
        <button
          key={item.id}
          className={`theme-chip ${theme === item.id ? "theme-chip-active" : ""}`}
          onClick={() => onChange(item.id)}
          type="button"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Layout({ children, theme, onThemeChange }) {
  const nav = useNavigate();
  const location = useLocation();
  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="brand-block">
            <img src="/logo.png" className="logo-img" />
            <div className="brand-copy">
              <div className="logo">Slotae World</div>
              <p className="sidebar-copy">A focused visual board for references, cover art, and sharp ideas.</p>
            </div>
          </div>

          <div className="sidebar-actions">
            <button className={`nav-btn ${location.pathname === "/notes" ? "nav-btn-active" : ""}`}
             onClick={() => nav("/notes")}>Kepp Memo</button>
            <button className={`nav-btn ${location.pathname === "/calculator" ? "nav-btn-active" : ""}`}
             onClick={() => nav("/calculator")}>Calculator</button>
             <button className={`nav-btn ${location.pathname === "/linkedlist" ? "nav-btn-active" : ""}`}
             onClick={() => nav("/linkedlist")}>Linked List</button>
            <button className={`nav-btn ${location.pathname === "/student" ? "nav-btn-active" : ""}`}
            onClick={() => nav("/student")}>Student</button>
            <button className="nav-btn nav-btn-ghost" onClick={logout}>Sign Out</button>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-theme">
            <p className="theme-label">Palette</p>
            <ThemeDock theme={theme} onChange={onThemeChange} />
          </div>

          <div className="sidebar-meta">
            <span>Curate</span>
            <span>Visuals</span>
            <span>Focus</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="main-shell">{children}</div>
      </main>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "neon");

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/notes" element={
            <ProtectedRoute>
              <Layout theme={theme} onThemeChange={setTheme}>
                <Notes />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/calculator" element={
          <ProtectedRoute>
          <Layout theme={theme} onThemeChange={setTheme}>
            <Calculator />
            </Layout>
            </ProtectedRoute> 
           }/>
           <Route path="/linkedlist" element={
           <ProtectedRoute>
           <Layout theme={theme} onThemeChange={setTheme}>
           <LinkedList />
           </Layout>
           </ProtectedRoute>
          }/>
          <Route path="/student" element={
          <ProtectedRoute>
          <Layout theme={theme} onThemeChange={setTheme}>
          <Student />
          </Layout>
          </ProtectedRoute>
          }/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

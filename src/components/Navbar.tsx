
"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const links = [
    { name: "Inicio", href: "#inicio" },
    { name: "Productos", href: "#productos" },
    { name: "Categorías", href: "#categorias" },
    { name: "Ofertas", href: "#ofertas" },
    { name: "Soporte", href: "#soporte" },
  ];

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    document.documentElement.dataset.theme =
      newTheme ? "dark" : "light";
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#inicio" className="brand">
          <span className="brand-icon">🪲</span>

          <span className="brand-name">
            ESCARABAJO
            <strong>TECH ZONE</strong>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">

          <form
            className="search-box"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="search"
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar productos"
            />

            <button type="submit" aria-label="Buscar">
              ⌕
            </button>
          </form>

          <button
            className="nav-icon"
            aria-label="Mi cuenta"
            type="button"
          >
            ♙
          </button>

          <button
            className="nav-icon cart-icon"
            aria-label="Carrito"
            type="button"
          >
            🛒
            <span className="cart-count">0</span>
          </button>

          <button
            className="nav-icon"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            type="button"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            type="button"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>
    </header>
  );
}

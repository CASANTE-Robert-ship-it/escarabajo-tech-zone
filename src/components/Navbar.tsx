
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);

  const {
    cart,
    cartCount,
    subtotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const links = [
    { name: "Inicio", href: "#inicio" },
    { name: "Productos", href: "#productos" },
    { name: "Categorías", href: "#categorias" },
    { name: "Ofertas", href: "#ofertas" },
    { name: "Soporte", href: "#soporte" },
  ];

  function toggleTheme() {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    document.documentElement.dataset.theme =
      newTheme ? "dark" : "light";
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    document.getElementById("productos")?.scrollIntoView({
      behavior: "smooth",
    });

    window.dispatchEvent(
      new CustomEvent("product-search", {
        detail: search,
      })
    );
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="#inicio"
          className="brand"
          onClick={() => setMenuOpen(false)}
          aria-label="Escarabajo Tech Zone - Inicio"
        >
          <img
            src="/images/logo-escarabajo-icon.png"
            alt=""
            className="brand-icon"
            width={43}
            height={48}
          />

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
          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Buscar productos..."
              aria-label="Buscar productos"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <button type="submit" aria-label="Buscar">
              ⌕
            </button>
          </form>

          <button
            className="nav-icon"
            type="button"
            aria-label="Mi cuenta"
          >
            ♙
          </button>

          <button
            className="nav-icon cart-icon"
            type="button"
            aria-label="Abrir carrito"
            aria-expanded={cartOpen}
            onClick={() => setCartOpen((previous) => !previous)}
          >
            🛒
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="nav-icon"
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {cartOpen && (
        <div
          className="cart-panel"
          style={{
            position: "absolute",
            top: "100%",
            right: "5%",
            width: "min(400px, 92vw)",
            maxHeight: "75vh",
            overflowY: "auto",
            zIndex: 1000,
            padding: "20px",
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--primary)",
            borderRadius: "12px",
            boxShadow: "0 12px 35px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "18px",
            }}
          >
            <h3 style={{ margin: 0 }}>
              Mi carrito ({cartCount})
            </h3>

            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Cerrar carrito"
              style={{
                background: "transparent",
                border: 0,
                color: "inherit",
                fontSize: "22px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "25px 0" }}>
              <p>Tu carrito está vacío.</p>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                style={{
                  marginTop: "12px",
                  padding: "10px 18px",
                  border: "1px solid var(--primary)",
                  borderRadius: "7px",
                  background: "var(--primary)",
                  color: "#07111b",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(128,128,128,0.25)",
                  }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong>{item.product.name}</strong>

                    <div style={{ color: "var(--primary)" }}>
                      Bs {item.product.price.toLocaleString("es-BO")}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "8px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                        aria-label={`Disminuir cantidad de ${item.product.name}`}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        disabled={
                          item.quantity >= item.product.stock
                        }
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                        aria-label={`Aumentar cantidad de ${item.product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.product.id)
                    }
                    aria-label={`Eliminar ${item.product.name}`}
                    style={{
                      background: "transparent",
                      border: 0,
                      color: "var(--accent)",
                      cursor: "pointer",
                    }}
                  >
                    🗑
                  </button>
                </div>
              ))}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "20px",
                  fontSize: "17px",
                }}
              >
                <strong>Subtotal:</strong>

                <strong style={{ color: "var(--primary)" }}>
                  Bs {subtotal.toLocaleString("es-BO")}
                </strong>
              </div>

              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: "18px",
                  padding: "13px",
                  borderRadius: "7px",
                  background: "var(--primary)",
                  color: "#07111b",
                  textAlign: "center",
                  textDecoration: "none",
                  fontWeight: 800,
                  fontSize: "13px",
                }}
              >
                Finalizar compra →
              </Link>

              <button
                type="button"
                onClick={clearCart}
                style={{
                  width: "100%",
                  marginTop: "12px",
                  padding: "11px",
                  border: "1px solid var(--accent)",
                  borderRadius: "7px",
                  background: "transparent",
                  color: "var(--accent)",
                  cursor: "pointer",
                }}
              >
                Vaciar carrito
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}

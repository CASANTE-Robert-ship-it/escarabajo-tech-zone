
"use client";

import { useEffect, useMemo, useState } from "react";

import { products } from "../data/products";
import type {
  Product,
  ProductCategory,
} from "../types/product";

import { useCart } from "@/context/CartContext";
import ProductCard from "./ProductCard";

type FilterCategory = ProductCategory | "todos";

const categories: {
  label: string;
  value: FilterCategory;
}[] = [
  { label: "Todos", value: "todos" },
  { label: "Computadoras", value: "computadoras" },
  { label: "Componentes", value: "componentes" },
  { label: "Periféricos", value: "perifericos" },
  { label: "Accesorios", value: "accesorios" },
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("todos");

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const { addToCart, cartCount } = useCart();

  // Escuchar búsquedas enviadas desde Navbar.
  useEffect(() => {
    function handleNavbarSearch(event: Event) {
      const customEvent = event as CustomEvent<string>;
      setSearch(customEvent.detail || "");
    }

    window.addEventListener(
      "product-search",
      handleNavbarSearch
    );

    return () => {
      window.removeEventListener(
        "product-search",
        handleNavbarSearch
      );
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "todos" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  function handleAddToCart(product: Product) {
    if (product.stock <= 0) return;

    addToCart(product);

    setMessage(`${product.name} agregado al carrito`);

    window.setTimeout(() => {
      setMessage("");
    }, 2500);
  }

  return (
    <section className="products-section" id="productos">
      <div className="products-heading">
        <span>TECNOLOGÍA PARA TODOS</span>

        <h2>
          Nuestros <strong>Productos</strong>
        </h2>

        <p>
          Descubre nuestros productos tecnológicos
          y lleva tu experiencia al siguiente nivel.
        </p>
      </div>

      <div className="products-toolbar">
        <div className="products-filters">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={
                selectedCategory === category.value
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() =>
                setSelectedCategory(category.value)
              }
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="products-search">
          <input
            type="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Buscar productos"
          />

          <span>⌕</span>
        </div>
      </div>

      <div className="products-results">
        <p>
          Mostrando{" "}
          <strong>{filteredProducts.length}</strong> productos
        </p>

        <p className="cart-indicator">
          🛒 Carrito: <strong>{cartCount}</strong>
        </p>
      </div>

      {message && (
        <div className="cart-message" role="status">
          ✓ {message}
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="products-empty">
          <span>🔍</span>
          <h3>No encontramos productos</h3>
          <p>Prueba con otra búsqueda o categoría.</p>
        </div>
      )}
    </section>
  );
}

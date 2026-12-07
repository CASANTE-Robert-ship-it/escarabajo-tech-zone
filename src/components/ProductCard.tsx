
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;

  function handleAddToCart() {
    if (isOutOfStock) return;

    onAddToCart(product);
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        {isOutOfStock && (
          <span className="product-out-stock">
            AGOTADO
          </span>
        )}
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-rating">
          <span aria-hidden="true">★</span>
          {product.rating.toFixed(1)}
        </div>

        <div className="product-prices">
          <strong>
            Bs {product.price.toLocaleString("es-BO")}
          </strong>

          {product.oldPrice !== undefined && (
            <del>
              Bs {product.oldPrice.toLocaleString("es-BO")}
            </del>
          )}
        </div>

        <p className="product-stock">
          {isOutOfStock
            ? "Producto agotado"
            : `${product.stock} unidades disponibles`}
        </p>

        <button
          className="product-button"
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          aria-label={
            isOutOfStock
              ? `${product.name} agotado`
              : `Agregar ${product.name} al carrito`
          }
        >
          {isOutOfStock
            ? "No disponible"
            : "Agregar al carrito +"}
        </button>
      </div>
    </article>
  );
}

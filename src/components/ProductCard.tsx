import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import "./ProductCard.css";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const { addItem } = useCart();
  const [toast, setToast] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
  <>
    <Link to={`/product/${product.id}`} className="product-card iridescent-card">
      <div
        className="product-card-visual"
        style={{ background: product.gradient }}
      >
        {product.image ? (
          <img src={product.image} alt={product.name} className="product-img" />
        ) : (
          <span className="product-emoji">{product.emoji}</span>
        )}
        {product.smart && product.inStock && (
          <span className="featured-tag">智能诵经</span>
        )}
        {!product.inStock && <span className="sold-out">售罄</span>}
        {product.featured && product.inStock && (
          <span className="featured-tag">臻选</span>
        )}
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-subtitle">{product.subtitle}</p>
        <div className="product-card-footer">
          <div className="product-prices">
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            className="btn-add"
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={`加入购物车 ${product.name}`}
          >
            {product.inStock ? "+" : "—"}
          </button>
        </div>
      </div>
    </Link>
    <div className={`toast ${toast ? "visible" : ""}`} role="status">
      已加入购物车 ✓
    </div>
  </>
  );
}

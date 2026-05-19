import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { getProduct, formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProduct(id) : undefined;
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(false);

  if (!product) return <Navigate to="/shop" replace />;

  const handleAdd = () => {
    if (!product.inStock) return;
    addItem(product, qty);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="page container product-detail">
      <nav className="breadcrumb">
        <Link to="/">首页</Link>
        <span>/</span>
        <Link to="/shop">商品</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div
          className="detail-visual iridescent-card"
          style={{ background: product.gradient }}
        >
          <span className="detail-emoji">{product.emoji}</span>
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-subtitle">{product.subtitle}</p>

          <div className="detail-prices">
            <span className="price-main">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-was">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <dl className="detail-meta">
            <div>
              <dt>材质</dt>
              <dd>{product.material}</dd>
            </div>
            {product.beads && (
              <div>
                <dt>颗数</dt>
                <dd>{product.beads} 颗</dd>
              </div>
            )}
            <div>
              <dt>库存</dt>
              <dd>{product.inStock ? "现货" : "补货中"}</dd>
            </div>
          </dl>

          <p className="detail-desc">{product.description}</p>

          <ul className="detail-features">
            {product.features.map((f) => (
              <li key={f}>✦ {f}</li>
            ))}
          </ul>

          {product.inStock && (
            <div className="detail-actions">
              <div className="qty-control">
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  aria-label="减少数量"
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((n) => n + 1)}
                  aria-label="增加数量"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleAdd}
              >
                加入购物车
              </button>
            </div>
          )}

          {!product.inStock && (
            <p className="out-of-stock-msg">该商品暂时售罄，敬请期待补货</p>
          )}

          <Link to="/cart" className="link-cart">
            查看购物车 →
          </Link>
        </div>
      </div>

      <div className={`toast ${toast ? "visible" : ""}`}>
        已加入 {qty} 件到购物车 ✓
      </div>
    </div>
  );
}

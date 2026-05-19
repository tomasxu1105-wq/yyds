import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import "./Cart.css";

export function Cart() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalCount } =
    useCart();

  const shipping = totalPrice >= 299 || totalPrice === 0 ? 0 : 15;
  const discount = totalPrice >= 299 ? 50 : 0;
  const grandTotal = Math.max(0, totalPrice + shipping - discount);

  if (items.length === 0) {
    return (
      <div className="page container cart-page">
        <h1 className="section-title">购物车</h1>
        <div className="cart-empty iridescent-card">
          <span className="empty-icon">🪷</span>
          <p>购物车是空的，去挑选一串心仪的佛珠吧</p>
          <Link to="/shop" className="btn btn-primary">
            去逛逛
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container cart-page">
      <div className="cart-header">
        <h1 className="section-title">购物车</h1>
        <button type="button" className="clear-btn" onClick={clearCart}>
          清空
        </button>
      </div>
      <p className="section-subtitle">共 {totalCount} 件商品</p>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart-item iridescent-card">
              <Link
                to={`/product/${product.id}`}
                className="cart-item-visual"
                style={{ background: product.gradient }}
              >
                <span>{product.emoji}</span>
              </Link>
              <div className="cart-item-info">
                <Link to={`/product/${product.id}`}>
                  <h3>{product.name}</h3>
                </Link>
                <p>{product.subtitle}</p>
                <p className="cart-item-price">{formatPrice(product.price)}</p>
              </div>
              <div className="cart-item-actions">
                <div className="qty-control">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    aria-label="减少"
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    aria-label="增加"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeItem(product.id)}
                >
                  移除
                </button>
              </div>
              <p className="cart-item-subtotal">
                {formatPrice(product.price * quantity)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="cart-summary iridescent-card">
          <h2>订单摘要</h2>
          <dl>
            <div>
              <dt>商品小计</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
            <div>
              <dt>运费</dt>
              <dd>{shipping === 0 ? "免运费" : formatPrice(shipping)}</dd>
            </div>
            {discount > 0 && (
              <div className="discount-row">
                <dt>满减优惠</dt>
                <dd>-{formatPrice(discount)}</dd>
              </div>
            )}
          </dl>
          {totalPrice < 299 && (
            <p className="shipping-hint">
              再购 {formatPrice(299 - totalPrice)} 即可包邮并享满299减50
            </p>
          )}
          <div className="cart-total">
            <span>合计</span>
            <strong>{formatPrice(grandTotal)}</strong>
          </div>
          <button type="button" className="btn btn-primary checkout-btn">
            结算（演示）
          </button>
          <p className="checkout-note">
            此为前端演示站，点击结算不会发起真实支付
          </p>
          <Link to="/shop" className="continue-link">
            ← 继续购物
          </Link>
        </aside>
      </div>
    </div>
  );
}

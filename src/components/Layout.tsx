import { Link, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Layout.css";

const navLinks = [
  { to: "/", label: "首页" },
  { to: "/shop", label: "全部商品" },
  { to: "/about", label: "关于我们" },
];

export function Layout() {
  const { totalCount } = useCart();
  const location = useLocation();

  return (
    <>
      <div className="aurora-bg" aria-hidden />
      <div className="orbs" aria-hidden>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-symbol">☸</span>
            <span className="logo-text">
              <span className="logo-name">莲华珠阁</span>
              <span className="logo-tag">Lotus Beads</span>
            </span>
          </Link>

          <nav className="nav">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`nav-link ${location.pathname === to ? "active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link to="/cart" className="cart-btn" aria-label={`购物车 ${totalCount} 件`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1.5" fill="currentColor" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              <path d="M6 6L5 3H2" />
            </svg>
            {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-symbol">🪷</span>
            <p>莲华珠阁 · 以珠传心，以彩映道</p>
          </div>
          <div className="footer-links">
            <span>客服微信：LotusBeads88</span>
            <span>·</span>
            <span>7天无理由退换</span>
            <span>·</span>
            <span>全国包邮满299</span>
          </div>
          <p className="footer-copy">© 2026 莲华珠阁 独立站 · 仅供演示</p>
        </div>
      </footer>
    </>
  );
}

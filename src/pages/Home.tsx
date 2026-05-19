import { Link } from "react-router-dom";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import "./Home.css";

const featured = products.filter((p) => p.featured && p.inStock);

const pillars = [
  {
    icon: "✦",
    title: "天然材质",
    desc: "菩提、紫檀、玛瑙等甄选原料，一物一证",
  },
  {
    icon: "◎",
    title: "匠心工艺",
    desc: "尼泊尔与景德镇工坊合作，手工打磨开光",
  },
  {
    icon: "❋",
    title: "七彩美学",
    desc: "琉璃与珐琅呈现虹彩光晕，禅意与时尚并存",
  },
];

export function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">佛珠 · 念珠 · 佛教文创</p>
            <h1 className="hero-title">
              <span>以珠传心</span>
              <span className="hero-title-accent">七彩映道</span>
            </h1>
            <p className="hero-desc">
              莲华珠阁甄选全球精品佛珠与佛教文创。天然材质、虹彩琉璃、
              匠心工艺——让每一次盘念，都成为一场光影与心灵的旅程。
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                探索全部商品
              </Link>
              <Link to="/shop?cat=佛珠" className="btn btn-outline">
                浏览佛珠系列
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <strong>2000+</strong>
                <span>满意香客</span>
              </div>
              <div>
                <strong>108</strong>
                <span>经典款式</span>
              </div>
              <div>
                <strong>7天</strong>
                <span>无忧退换</span>
              </div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden>
            <div className="hero-ring ring-1" />
            <div className="hero-ring ring-2" />
            <div className="hero-ring ring-3" />
            <div className="hero-beads">📿</div>
            <p className="hero-mantra">唵 · 嘛 · 呢 · 叭 · 咪 · 吽</p>
          </div>
        </div>
      </section>

      <section className="pillars container">
        {pillars.map((p) => (
          <div key={p.title} className="pillar iridescent-card">
            <span className="pillar-icon">{p.icon}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>

      <section className="container page-section">
        <h2 className="section-title">臻选推荐</h2>
        <p className="section-subtitle">虹彩流转，禅心自在</p>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="section-cta">
          <Link to="/shop" className="btn btn-gold">
            查看全部商品 →
          </Link>
        </div>
      </section>

      <section className="banner iridescent-card container">
        <div className="banner-content">
          <h2>新客专享 · 满299减50</h2>
          <p>注册即送佛珠保养指南，首单包邮到家</p>
          <Link to="/shop" className="btn btn-primary">
            立即选购
          </Link>
        </div>
        <div className="banner-glow" aria-hidden />
      </section>
    </div>
  );
}

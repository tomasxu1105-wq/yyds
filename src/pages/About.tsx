import { Link } from "react-router-dom";
import "./About.css";

export function About() {
  return (
    <div className="page container about-page">
      <h1 className="section-title">关于莲华珠阁</h1>
      <p className="section-subtitle">以珠传心 · 以彩映道</p>

      <div className="about-content iridescent-card">
        <div className="about-hero-text">
          <p>
            莲华珠阁创立于对佛教文化与东方美学的敬意。我们深入尼泊尔、印度、巴西等地，
            甄选天然菩提、小叶紫檀、冰种玛瑙等原料，并与国内景德镇、珐琅工坊合作，
            将传统制珠工艺与现代虹彩美学相融合。
          </p>
          <p>
            每一串佛珠、每一件文创，都经由师傅手工打磨、检验，力求在盘玩与佩戴中
            传递静心与祝福。七彩琉璃与珐琅釉色，在光线下流转如极光——这是我们对
            「炫彩」的理解：不是浮华，而是万物在光中显现的本真之美。
          </p>
        </div>

        <div className="about-values">
          <article>
            <h3>🙏 尊重信仰</h3>
            <p>产品描述如实标注材质与工艺，不夸大、不迷信化营销。</p>
          </article>
          <article>
            <h3>💎 品质为先</h3>
            <p>支持7天鉴赏、终身保养咨询，让您买得安心、戴得长久。</p>
          </article>
          <article>
            <h3>🌈 七彩美学</h3>
            <p>琉璃、玛瑙、珐琅呈现自然虹彩，禅意与当代设计并存。</p>
          </article>
        </div>

        <Link to="/shop" className="btn btn-primary">
          进入商城
        </Link>
      </div>
    </div>
  );
}

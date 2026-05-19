import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories, type Category } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import "./Shop.css";

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get("cat") ?? "全部";
  const sort = searchParams.get("sort") ?? "default";
  const q = searchParams.get("q")?.trim().toLowerCase() ?? "";

  const activeCat = categories.some((c) => c.id === catParam)
    ? (catParam as Category | "全部")
    : "全部";

  const filtered = useMemo(() => {
    let list = products;
    if (activeCat !== "全部") {
      list = list.filter((p) => p.category === activeCat);
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCat, sort, q]);

  const setCat = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id === "全部") next.delete("cat");
    else next.set("cat", id);
    setSearchParams(next);
  };

  const setSort = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === "default") next.delete("sort");
    else next.set("sort", value);
    setSearchParams(next);
  };

  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("q", value);
    else next.delete("q");
    setSearchParams(next);
  };

  return (
    <div className="page container shop-page">
      <h1 className="section-title">全部商品</h1>
      <p className="section-subtitle">佛珠念珠 · 佛像香具 · 佛教文创</p>

      <div className="shop-toolbar">
        <div className="category-tabs">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cat-tab ${activeCat === c.id ? "active" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="shop-filters">
          <input
            type="search"
            className="search-input"
            placeholder="搜索商品…"
            defaultValue={q}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">默认排序</option>
            <option value="price-asc">价格从低到高</option>
            <option value="price-desc">价格从高到低</option>
          </select>
        </div>
      </div>

      <p className="result-count">共 {filtered.length} 件商品</p>

      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state iridescent-card">
          <span>🔍</span>
          <p>未找到相关商品，试试其他分类或关键词</p>
        </div>
      )}
    </div>
  );
}

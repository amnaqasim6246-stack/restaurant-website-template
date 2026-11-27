import { useMemo, useState } from "react";
import { CATEGORIES } from "../data/seed";
import { useStore } from "../context/StoreContext.jsx";
import { formatPrice } from "../lib/format.js";
import Reveal from "../components/Reveal.jsx";

export default function Menu() {
  const { menu } = useStore();
  const [category, setCategory] = useState("All");

  const visible = useMemo(() => {
    return menu.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      return true;
    });
  }, [menu, category]);

  return (
    <section className="section">
      <div className="container">
        <Reveal>
        <header className="section-header">
          <p className="eyebrow">Menu</p>
          <h2>What we are serving</h2>
          <p>Start with a course, or read the whole list. If a dish is marked unavailable, we have simply run out for now.</p>
        </header>
        </Reveal>
        <div className="menu-toolbar" role="tablist" aria-label="Menu categories">
          {["All", ...CATEGORIES].map((name) => (
            <button
              key={name}
              type="button"
              className={category === name ? "filter-btn is-active" : "filter-btn"}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="empty">No dishes in this category yet. Add some from the demo admin panel.</p>
        ) : (
          <div className="menu-grid">
            {visible.map((item) => (
              <article className="menu-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <p className="price">{item.available ? formatPrice(item.price) : "—"}</p>
                <div className="meta">
                  <span className="pill">{item.category}</span>
                  {!item.available && <span className="pill pill-warn">Currently unavailable</span>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

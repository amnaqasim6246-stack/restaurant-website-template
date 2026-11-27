import { Link } from "react-router-dom";
import { RESTAURANT } from "../data/seed";
import { useStore } from "../context/StoreContext.jsx";
import { formatPrice } from "../lib/format.js";

export default function Home() {
  const { menu, deals } = useStore();
  const featuredIds = ["m3", "m5", "m12"];
  const featured = featuredIds
    .map((id) => menu.find((item) => item.id === id && item.available))
    .filter(Boolean);
  const activeDeals = deals.filter((deal) => deal.active).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Restaurant website template</p>
          <h1>Ember &amp; Olive</h1>
          <p>{RESTAURANT.tagline}. Sample content you can replace when you launch a real restaurant site.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/menu">
              View the menu
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Contact &amp; location
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">The kitchen</p>
            <h2>Fire, olive oil and a generous table</h2>
            <p>
              This home page is a starting point: a short introduction, a few dishes, and current
              offers. Edit everything from the demo admin panel — the data stays in your browser.
            </p>
          </header>
          <div className="feature-grid">
            {featured.map((item) => (
              <article className="card" key={item.id}>
                <p className="eyebrow">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className="price-label" style={{ marginTop: "0.8rem" }}>
                  {formatPrice(item.price)}
                </p>
              </article>
            ))}
          </div>
          <div className="cta-row" style={{ marginTop: "1.8rem" }}>
            <Link className="btn btn-outline" to="/menu">
              Browse the full menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">This week</p>
            <h2>Deals and set menus</h2>
          </header>
          <div className="deal-grid">
            {activeDeals.map((deal) => (
              <article className="deal-card" key={deal.id}>
                <h3>{deal.title}</h3>
                <p>{deal.description}</p>
                <p className="detail">{deal.detail}</p>
                <p className="price-label">{deal.priceLabel}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

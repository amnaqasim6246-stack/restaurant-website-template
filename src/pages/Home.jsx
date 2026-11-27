import { Link } from "react-router-dom";
import { RESTAURANT } from "../data/seed";
import { useStore } from "../context/StoreContext.jsx";
import { formatPrice } from "../lib/format.js";
import Reveal from "../components/Reveal.jsx";

export default function Home() {
  const { menu, deals } = useStore();
  const byId = (id) => menu.find((item) => item.id === id && item.available);
  const featuredMain = byId("m5");
  const featuredSide = [byId("m3"), byId("m12")].filter(Boolean);
  const activeDeals = deals.filter((deal) => deal.active).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Open Tuesday to Sunday</p>
            <h1>Ember &amp; Olive</h1>
            <p className="hero-lead">
              {RESTAURANT.tagline}. We cook over fire, keep the menu short, and leave room on the
              table for bread and a long lunch.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/menu">
                See the menu
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Hours and directions
              </Link>
            </div>
          </div>
          <aside className="hero-panel">
            <p className="hero-panel-kicker">On the pass this week</p>
            <p className="hero-panel-item">Slow lamb shoulder</p>
            <p className="hero-panel-item">Sea bass in saffron broth</p>
            <p className="hero-panel-item">Honey figs and yogurt</p>
            <p className="hero-panel-note">Lunch from midday. Evening service from six.</p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <header className="section-header">
              <p className="eyebrow">The kitchen</p>
              <h2>Fire, olive oil and a generous table</h2>
              <p>
                A few dishes we are particularly fond of at the moment. The rest of the list is on
                the menu, and it moves around a little through the week.
              </p>
            </header>
          </Reveal>
          {featuredMain && (
            <Reveal className="feature-layout">
              <article className="feature-main">
                <p className="kicker">{featuredMain.category}</p>
                <h3>{featuredMain.name}</h3>
                <p>{featuredMain.description}</p>
                <span className="price-label">{formatPrice(featuredMain.price)}</span>
              </article>
              <div className="feature-side">
                {featuredSide.map((item) => (
                  <article key={item.id}>
                    <p className="kicker">{item.category}</p>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p className="price-label" style={{ marginTop: "0.7rem" }}>
                      {formatPrice(item.price)}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          )}
          <div className="cta-row">
            <Link className="btn btn-outline" to="/menu">
              Browse the full menu
            </Link>
          </div>
        </div>
      </section>

      <section className="deal-band">
        <div className="container">
          <Reveal>
            <header className="section-header">
              <p className="eyebrow">This week</p>
              <h2>Set menus and quieter tables</h2>
              <p>Useful if you are coming midweek, or sharing Sunday lunch with one other person.</p>
            </header>
          </Reveal>
          <Reveal className="deal-grid">
            {activeDeals.map((deal) => (
              <article className="deal-card" key={deal.id}>
                <h3>{deal.title}</h3>
                <p>{deal.description}</p>
                <p className="detail">{deal.detail}</p>
                <p className="price-label">{deal.priceLabel}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useStore } from "../context/StoreContext.jsx";

export default function Deals() {
  const { deals } = useStore();
  const list = deals.filter((deal) => deal.active);

  return (
    <section className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">Deals</p>
          <h2>Set menus and seasonal offers</h2>
          <p>A few set menus we put on when the week is quieter, or when Sunday feels like a long lunch.</p>
        </header>
        {list.length === 0 ? (
          <p className="empty">There are no active deals at the moment.</p>
        ) : (
          <div className="deal-grid">
            {list.map((deal) => (
              <article className="deal-card" key={deal.id}>
                <h3>{deal.title}</h3>
                <p>{deal.description}</p>
                <p className="detail">{deal.detail}</p>
                <p className="price-label">{deal.priceLabel}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

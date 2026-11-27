import { RESTAURANT } from "../data/seed";

export default function About() {
  return (
    <section className="section">
      <div className="container about-layout">
        <div className="story">
          <header className="section-header">
            <p className="eyebrow">About</p>
            <h2>A small kitchen with a long lunch</h2>
          </header>
          <p>
            Ember &amp; Olive is fictional sample content for this template. In a real project this
            page would tell the story of the restaurant: how the room feels, what the kitchen cares
            about, and why guests come back.
          </p>
          <p>
            The tone here is unhurried and seasonal — vegetables cooked over fire, olive oil used
            generously, and menus that can change through the week. Replace this copy with your own
            before you publish.
          </p>
          <p>{RESTAURANT.description}</p>
        </div>
        <aside className="info-card">
          <h3>Good to know</h3>
          <ul className="contact-list" style={{ marginTop: "1rem" }}>
            <li>
              <span>Kitchen style</span>
              <strong>Mediterranean, seasonal</strong>
            </li>
            <li>
              <span>Dietary notes</span>
              <strong>Ask the team when you book</strong>
            </li>
            <li>
              <span>Private tables</span>
              <strong>Mention it in your message</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

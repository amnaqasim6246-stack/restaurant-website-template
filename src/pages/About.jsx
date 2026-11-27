import { RESTAURANT } from "../data/seed";
import Reveal from "../components/Reveal.jsx";

export default function About() {
  return (
    <section className="section">
      <div className="container about-layout">
        <Reveal className="story">
          <header className="section-header">
            <p className="eyebrow">About</p>
            <h2>A small kitchen with a long lunch</h2>
          </header>
          <p>
            Ember &amp; Olive started as a room we opened for friends: a short menu, a fire we
            could keep an eye on, and enough space to linger after the plates were cleared. The
            hours are still the same, and so is the way we cook.
          </p>
          <p>{RESTAURANT.description}</p>
          <p>
            If you are planning a larger table, a note ahead of time is helpful. We are happy to
            talk through the menu if someone is eating more carefully than the rest of the table.
          </p>
        </Reveal>
        <Reveal as="aside" className="info-card">
          <h3>Before you visit</h3>
          <ul className="contact-list" style={{ marginTop: "1rem" }}>
            <li>
              <span>Kitchen</span>
              <strong>Mediterranean, seasonal</strong>
            </li>
            <li>
              <span>Dietary notes</span>
              <strong>Ask us when you book</strong>
            </li>
            <li>
              <span>Larger tables</span>
              <strong>A message helps us plan</strong>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

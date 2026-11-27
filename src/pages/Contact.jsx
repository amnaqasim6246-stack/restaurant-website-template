import { useState } from "react";
import { RESTAURANT } from "../data/seed";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section">
      <div className="container contact-layout">
        <div>
          <header className="section-header">
            <p className="eyebrow">Contact &amp; location</p>
            <h2>Find the table</h2>
            <p>
              We are on Ember Lane, a short walk from the market. If you are coming in the evening,
              a message ahead of time is useful on Fridays and Saturdays.
            </p>
          </header>
          <ul className="contact-list">
            <li>
              <span>Address</span>
              <strong>{RESTAURANT.address}</strong>
            </li>
            <li>
              <span>Phone</span>
              <strong>
                <a href={RESTAURANT.phoneHref}>{RESTAURANT.phone}</a>
              </strong>
            </li>
            <li>
              <span>Email</span>
              <strong>
                <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
              </strong>
            </li>
          </ul>
          <h3 style={{ fontFamily: "var(--font-serif)", margin: "1.8rem 0 0.6rem" }}>Hours</h3>
          <ul className="hours-list">
            {RESTAURANT.hours.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <strong>{row.time}</strong>
              </li>
            ))}
          </ul>
          <div className="map-placeholder" role="img" aria-label="Map placeholder for the demo address">
            <div>
              <strong>Map placeholder</strong>
              <p>Drop in an OpenStreetMap or Google Maps embed when you use a real address.</p>
            </div>
          </div>
        </div>

        <form className="form-card" onSubmit={onSubmit}>
          <h3>Send a message</h3>
          <p className="form-note">
            This form is a demo. It does not send email or store your message on a server.
          </p>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            required
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              Submit demo form
            </button>
          </div>
          {submitted && (
            <p className="form-note" role="status" style={{ marginTop: "1rem" }}>
              Thanks, {form.name || "there"}. In a live site this would be emailed to the
              restaurant. Nothing was sent.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

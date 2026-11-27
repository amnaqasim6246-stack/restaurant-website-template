import { RESTAURANT } from "../data/seed";

export default function FloatingActions() {
  const message = encodeURIComponent(
    "Hello, I am getting in touch from the Ember & Olive demo website."
  );
  const whatsapp = `https://wa.me/${RESTAURANT.whatsapp}?text=${message}`;

  return (
    <div className="float-actions">
      <a
        className="float-btn whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message on WhatsApp (demo number)"
        title="WhatsApp (demo number)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.5 2 2 6.4 2 11.85c0 1.74.5 3.44 1.44 4.93L2 22l5.38-1.4a10.2 10.2 0 0 0 4.66 1.13h.04c5.54 0 10.04-4.4 10.04-9.85C22.12 6.4 17.58 2 12.04 2zm0 17.97h-.03a8.4 8.4 0 0 1-4.28-1.17l-.3-.18-3.19.83.85-3.1-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.76-8.23 8.4-8.23 4.63 0 8.4 3.7 8.4 8.23 0 4.54-3.77 8.23-8.4 8.23zm4.6-6.16c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.56.13-.17.25-.64.8-.79.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25 0-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z" />
        </svg>
      </a>
      <a
        className="float-btn call"
        href={RESTAURANT.phoneHref}
        aria-label={`Call the restaurant (demo number ${RESTAURANT.phone})`}
        title={`Call (demo) ${RESTAURANT.phone}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.8 21 3 13.2 3 3.6 3 3 3.4 2.6 4 2.6h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.3z" />
        </svg>
      </a>
    </div>
  );
}

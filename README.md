# Ember & Olive — Restaurant Website Template

A modern restaurant website template with a public menu, deals, contact details and a demo admin panel for managing content in the browser.

## Features

- Home, Menu, Deals, About, and Contact & Location pages
- Menu filtering by category
- Sample deals and set-menu offers
- WhatsApp and call buttons (demo numbers, clearly labelled)
- Demo contact form that does not send messages
- Admin panel with a clearly labelled demo login (`demo` / `demo123`)
- Add, edit and delete menu items and deals
- Content stored in `localStorage` on this device only, with a reset to sample data
- Responsive layout and keyboard-accessible navigation

All restaurant copy, the address and the phone number are sample content for the template. They do not describe a real business.

## Tech stack

- React 18
- Vite
- React Router (HashRouter, so it can be hosted on GitHub Pages)
- CSS (no UI kit)
- localStorage for the admin panel

## Screenshots

Home page:

![Ember and Olive home page](docs/screenshots/home.png)

Filterable menu:

![Menu page with category filters](docs/screenshots/menu.png)

Contact and location:

![Contact page](docs/screenshots/contact.png)

Demo admin panel:

![Admin panel for menu items](docs/screenshots/admin.png)

## How to run it

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

To create a production build:

```bash
npm run build
npm run preview
```

### Demo admin

1. Go to `#/admin` or use the Admin link in the header.
2. Sign in with username `demo` and password `demo123`.
3. Add, edit or delete menu items and deals. Changes stay in your browser.

## Live demo

_Add your GitHub Pages URL here after you publish the repo, for example:_

`https://YOUR_GITHUB_USERNAME.github.io/restaurant-website-template/`

Because the app uses HashRouter, GitHub Pages can serve the `dist` folder without extra fallback routes.

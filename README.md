# Ember & Olive

A restaurant website with a menu, weekly offers, contact details, and a small admin page for editing dishes and deals. I built it as a template that a real kitchen could take and rewrite.

The public pages are written as if Ember & Olive were a modest Mediterranean restaurant. The address and phone number are just for the demo, and the admin login is clearly marked as such.

## What’s in it

- Home, menu, deals, about, and a contact page with hours
- Menu filtered by course
- A WhatsApp button and a call button (demo numbers)
- A contact form that does not send messages
- An admin page, stored in the browser with localStorage, for adding, editing and removing menu items and deals

Demo admin login: `demo` / `demo123`

## Built with

React, Vite, and React Router. The admin data never leaves the browser.

## Screenshots

The home page:

![Ember and Olive home page](docs/screenshots/home.png)

The menu:

![Menu page](docs/screenshots/menu.png)

Contact and hours:

![Contact page](docs/screenshots/contact.png)

The demo admin page:

![Admin page](docs/screenshots/admin.png)

## Running it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To build a production copy:

```bash
npm run build
npm run preview
```

## Live site

[amnaqasim6246-stack.github.io/restaurant-website-template](https://amnaqasim6246-stack.github.io/restaurant-website-template/)

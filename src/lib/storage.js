import { SEED_DEALS, SEED_MENU } from "../data/seed";

const MENU_KEY = "ember-olive-menu";
const DEALS_KEY = "ember-olive-deals";
const AUTH_KEY = "ember-olive-admin";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadMenu() {
  return read(MENU_KEY, SEED_MENU);
}

export function saveMenu(items) {
  write(MENU_KEY, items);
}

export function loadDeals() {
  return read(DEALS_KEY, SEED_DEALS);
}

export function saveDeals(items) {
  write(DEALS_KEY, items);
}

export function isAdminSignedIn() {
  return localStorage.getItem(AUTH_KEY) === "1";
}

export function setAdminSignedIn(value) {
  if (value) localStorage.setItem(AUTH_KEY, "1");
  else localStorage.removeItem(AUTH_KEY);
}

export function resetAllContent() {
  write(MENU_KEY, SEED_MENU);
  write(DEALS_KEY, SEED_DEALS);
}

export function createId(prefix) {
  return prefix + "-" + Math.random().toString(36).slice(2, 9);
}

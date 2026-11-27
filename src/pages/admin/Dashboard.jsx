import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/seed";
import { useStore } from "../../context/StoreContext.jsx";
import { formatPrice } from "../../lib/format.js";

const emptyItem = {
  name: "",
  description: "",
  price: "",
  category: CATEGORIES[0],
  available: true,
};

const emptyDeal = {
  title: "",
  description: "",
  detail: "",
  priceLabel: "",
  active: true,
};

export default function AdminDashboard() {
  const store = useStore();
  const [tab, setTab] = useState("menu");
  const [item, setItem] = useState(emptyItem);
  const [deal, setDeal] = useState(emptyDeal);
  const [editingItem, setEditingItem] = useState(null);
  const [editingDeal, setEditingDeal] = useState(null);

  function submitItem(event) {
    event.preventDefault();
    const payload = {
      ...item,
      price: Number(item.price),
      available: Boolean(item.available),
    };
    if (editingItem) {
      store.updateMenuItem(editingItem, payload);
      setEditingItem(null);
    } else {
      store.addMenuItem(payload);
    }
    setItem(emptyItem);
  }

  function submitDeal(event) {
    event.preventDefault();
    if (editingDeal) {
      store.updateDeal(editingDeal, deal);
      setEditingDeal(null);
    } else {
      store.addDeal(deal);
    }
    setDeal(emptyDeal);
  }

  function startEditItem(row) {
    setTab("menu");
    setEditingItem(row.id);
    setItem({
      name: row.name,
      description: row.description,
      price: String(row.price),
      category: row.category,
      available: row.available,
    });
  }

  function startEditDeal(row) {
    setTab("deals");
    setEditingDeal(row.id);
    setDeal({
      title: row.title,
      description: row.description,
      detail: row.detail,
      priceLabel: row.priceLabel,
      active: row.active,
    });
  }

  return (
    <div className="admin-shell">
      <div className="admin-bar">
        <div className="container admin-bar-inner">
          <strong>Ember &amp; Olive · Demo admin</strong>
          <div className="row-actions">
            <Link to="/">View site</Link>
            <button className="linkish" type="button" onClick={store.signOut}>
              Sign out
            </button>
          </div>
        </div>
      </div>
      <div className="admin-wrap">
        <p className="banner">
          <strong>Demo panel.</strong> Changes are stored in this browser with localStorage. They
          are not saved to a server and will not appear on other devices. You can reset to the
          original sample content at any time.
        </p>
        <div className="admin-header" style={{ marginBottom: "1rem" }}>
          <div className="menu-toolbar">
            <button
              type="button"
              className={tab === "menu" ? "filter-btn is-active" : "filter-btn"}
              onClick={() => setTab("menu")}
            >
              Menu items
            </button>
            <button
              type="button"
              className={tab === "deals" ? "filter-btn is-active" : "filter-btn"}
              onClick={() => setTab("deals")}
            >
              Deals
            </button>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-small"
            onClick={() => {
              if (window.confirm("Reset menu and deals back to the original sample content?")) {
                store.resetContent();
                setEditingItem(null);
                setEditingDeal(null);
                setItem(emptyItem);
                setDeal(emptyDeal);
              }
            }}
          >
            Reset sample content
          </button>
        </div>

        {tab === "menu" ? (
          <div className="admin-card">
            <h2>{editingItem ? "Edit menu item" : "Add a menu item"}</h2>
            <form onSubmit={submitItem}>
              <label htmlFor="item-name">Name</label>
              <input
                id="item-name"
                required
                value={item.name}
                onChange={(event) => setItem({ ...item, name: event.target.value })}
              />
              <label htmlFor="item-desc">Description</label>
              <textarea
                id="item-desc"
                required
                value={item.description}
                onChange={(event) => setItem({ ...item, description: event.target.value })}
              />
              <label htmlFor="item-price">Price</label>
              <input
                id="item-price"
                type="number"
                min="0"
                step="0.5"
                required
                value={item.price}
                onChange={(event) => setItem({ ...item, price: event.target.value })}
              />
              <label htmlFor="item-cat">Category</label>
              <select
                id="item-cat"
                value={item.category}
                onChange={(event) => setItem({ ...item, category: event.target.value })}
              >
                {CATEGORIES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={item.available}
                  onChange={(event) => setItem({ ...item, available: event.target.checked })}
                />
                Available
              </label>
              <div className="form-actions">
                <button className="btn btn-primary" type="submit">
                  {editingItem ? "Save changes" : "Add item"}
                </button>
                {editingItem && (
                  <button
                    className="btn btn-outline"
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
                      setItem(emptyItem);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="table-wrap" style={{ marginTop: "1.8rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {store.menu.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <strong>{row.name}</strong>
                        <div className="muted">{row.description}</div>
                      </td>
                      <td>{row.category}</td>
                      <td>{formatPrice(row.price)}</td>
                      <td>{row.available ? "Available" : "Hidden"}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn btn-outline btn-small"
                            onClick={() => startEditItem(row)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-small"
                            onClick={() => {
                              if (window.confirm("Delete this menu item?")) store.deleteMenuItem(row.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="admin-card">
            <h2>{editingDeal ? "Edit deal" : "Add a deal"}</h2>
            <form onSubmit={submitDeal}>
              <label htmlFor="deal-title">Title</label>
              <input
                id="deal-title"
                required
                value={deal.title}
                onChange={(event) => setDeal({ ...deal, title: event.target.value })}
              />
              <label htmlFor="deal-desc">Description</label>
              <textarea
                id="deal-desc"
                required
                value={deal.description}
                onChange={(event) => setDeal({ ...deal, description: event.target.value })}
              />
              <label htmlFor="deal-detail">When / details</label>
              <input
                id="deal-detail"
                value={deal.detail}
                onChange={(event) => setDeal({ ...deal, detail: event.target.value })}
              />
              <label htmlFor="deal-price">Price label</label>
              <input
                id="deal-price"
                required
                placeholder="22 per person"
                value={deal.priceLabel}
                onChange={(event) => setDeal({ ...deal, priceLabel: event.target.value })}
              />
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={deal.active}
                  onChange={(event) => setDeal({ ...deal, active: event.target.checked })}
                />
                Active
              </label>
              <div className="form-actions">
                <button className="btn btn-primary" type="submit">
                  {editingDeal ? "Save changes" : "Add deal"}
                </button>
                {editingDeal && (
                  <button
                    className="btn btn-outline"
                    type="button"
                    onClick={() => {
                      setEditingDeal(null);
                      setDeal(emptyDeal);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="table-wrap" style={{ marginTop: "1.8rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Deal</th>
                    <th>Details</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {store.deals.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <strong>{row.title}</strong>
                        <div className="muted">{row.description}</div>
                      </td>
                      <td>{row.detail}</td>
                      <td>{row.priceLabel}</td>
                      <td>{row.active ? "Active" : "Off"}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn btn-outline btn-small"
                            onClick={() => startEditDeal(row)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-small"
                            onClick={() => {
                              if (window.confirm("Delete this deal?")) store.deleteDeal(row.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

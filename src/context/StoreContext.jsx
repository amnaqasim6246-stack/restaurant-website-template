import { createContext, useContext, useMemo, useState } from "react";
import {
  createId,
  isAdminSignedIn,
  loadDeals,
  loadMenu,
  resetAllContent,
  saveDeals,
  saveMenu,
  setAdminSignedIn,
} from "../lib/storage";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [menu, setMenu] = useState(() => loadMenu());
  const [deals, setDeals] = useState(() => loadDeals());
  const [signedIn, setSignedIn] = useState(() => isAdminSignedIn());

  const api = useMemo(
    () => ({
      menu,
      deals,
      signedIn,
      addMenuItem(item) {
        setMenu((current) => {
          const next = [...current, { ...item, id: createId("m") }];
          saveMenu(next);
          return next;
        });
      },
      updateMenuItem(id, patch) {
        setMenu((current) => {
          const next = current.map((item) => (item.id === id ? { ...item, ...patch } : item));
          saveMenu(next);
          return next;
        });
      },
      deleteMenuItem(id) {
        setMenu((current) => {
          const next = current.filter((item) => item.id !== id);
          saveMenu(next);
          return next;
        });
      },
      addDeal(item) {
        setDeals((current) => {
          const next = [...current, { ...item, id: createId("d") }];
          saveDeals(next);
          return next;
        });
      },
      updateDeal(id, patch) {
        setDeals((current) => {
          const next = current.map((item) => (item.id === id ? { ...item, ...patch } : item));
          saveDeals(next);
          return next;
        });
      },
      deleteDeal(id) {
        setDeals((current) => {
          const next = current.filter((item) => item.id !== id);
          saveDeals(next);
          return next;
        });
      },
      signIn() {
        setAdminSignedIn(true);
        setSignedIn(true);
      },
      signOut() {
        setAdminSignedIn(false);
        setSignedIn(false);
      },
      resetContent() {
        resetAllContent();
        setMenu(loadMenu());
        setDeals(loadDeals());
      },
    }),
    [menu, deals, signedIn]
  );

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}

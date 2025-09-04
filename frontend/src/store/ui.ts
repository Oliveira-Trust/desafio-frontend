import { create } from "zustand";
import type { User, Wallet } from "../types";
type Filters = { nome?: string; sobrenome?: string; email?: string };
type UIState = {
  currency: "BRL" | "USD" | "EUR";
  filters: Filters;
  setFilters: (f: Filters) => void;
  walletModal: { open: boolean; user?: User; wallet?: Wallet };
  openWalletModal: (user?: User, wallet?: Wallet) => void;
  closeWalletModal: () => void;
  userModal: { open: boolean; user?: User };
  openUserModal: (user: User) => void;
  closeUserModal: () => void;
  confirm: { open: boolean; onConfirm?: () => void; title?: string; text?: string };
  askConfirm: (opts: Omit<UIState["confirm"], "open">) => void;
  closeConfirm: () => void;
};
export const useUI = create<UIState>((set) => ({
  currency: "BRL",
  filters: {},
  setFilters: (filters) => set({ filters }),
  walletModal: { open: false },
  openWalletModal: (user, wallet) => set({ walletModal: { open: true, user, wallet } }),
  closeWalletModal: () => set({ walletModal: { open: false } }),
  userModal: { open: false },
  openUserModal: (user) => set({ userModal: { open: true, user } }),
  closeUserModal: () => set({ userModal: { open: false } }),
  confirm: { open: false },
  askConfirm: (opts) => set({ confirm: { open: true, ...opts } }),
  closeConfirm: () => set({ confirm: { open: false } }),
}));

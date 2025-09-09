import { create } from "zustand";
type Filters = { nome?:string; sobrenome?:string; email?:string };

export type UIState = {
  userModal: {
    open: boolean;
    user?: import("../types").User;
  };
};

export interface UIStoreState {
  filters: Filters;
  setFilters: (f: Filters) => void;
  userModal: {
    open: boolean;
    user?: import("../types").User;
  };
  closeUserModal: () => void;
}

export const useUI = create<UIStoreState>((set) => ({
  filters: {},
  setFilters: (filters) => set({ filters }),
  userModal: {
    open: false,
    user: undefined,
  },
  closeUserModal: () => set((state) => ({
    userModal: {
      ...state.userModal,
      open: false,
      user: undefined,
    }
  })),
}));

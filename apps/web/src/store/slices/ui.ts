import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppNotification } from "@/types/domain";

type ModalState = Record<string, boolean>;

type UIState = {
  theme: "light" | "dark";
  sidebarOpen: boolean;
  notifications: AppNotification[];
  modals: ModalState;
};

const initialState: UIState = {
  theme: "light",
  sidebarOpen: false,
  notifications: [],
  modals: {}
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    addNotification(state, action: PayloadAction<AppNotification>) {
      state.notifications.unshift(action.payload);
    },
    removeNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.filter((notification) => notification.id !== action.payload);
    },
    openModal(state, action: PayloadAction<string>) {
      state.modals[action.payload] = true;
    },
    closeModal(state, action: PayloadAction<string>) {
      state.modals[action.payload] = false;
    }
  }
});

export const { toggleTheme, toggleSidebar, addNotification, removeNotification, openModal, closeModal } =
  uiSlice.actions;
export const uiReducer = uiSlice.reducer;
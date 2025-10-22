import { create } from "zustand";

export const useToggleStore = create((set) => ({
  toggleOpen: false,
  isModalOpen: false,
  selectedIndex: null,
  isPanelOpen: false,

  toggleSideBar: () => {
    set((state) => ({ toggleOpen: !state.toggleOpen }));
  },
  handleOpenModal: (idx) => {
    set(() => ({
      isModalOpen: true,
      selectedIndex: idx,
    }));
  },
  handleCloseModal: () => {
    set(() => ({
      isModalOpen: false,
      selectedIndex: null,
    }));
  },
  handleOpenPanel: () => {
    set(() => ({
      isPanelOpen: true,
    }));
  },
  handleClosePanel: () => {
    set(() => ({
      isPanelOpen: false,
    }));
  },
}));

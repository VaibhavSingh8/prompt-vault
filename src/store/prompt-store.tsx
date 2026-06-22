import { create } from "zustand";
import { devtools } from "zustand/middleware";

type PromptStore = {
  isEditorOpen: boolean;
  searchQuery: string;
  openEditor: () => void;
  closeEditor: () => void;
  setSearchQuery: (query: string) => void;
};

export const usePromptStore = create<PromptStore>()(
  devtools((set) => ({
    isEditorOpen: false,
    searchQuery: "",
    openEditor: () => set({ isEditorOpen: true }, false, "openEditor"),
    closeEditor: () => set({ isEditorOpen: false }, false, "closeEditor"),
    setSearchQuery: (searchQuery) =>
      set({ searchQuery }, false, "setSearchQuery"),
  })),
);

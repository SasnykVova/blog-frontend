import { create } from "zustand";

export type TArticleSort = "new" | "popular";

interface IArticleSortFilterStore {
  sort: TArticleSort;

  setSort: (value: TArticleSort) => void;
}

export const useArticleSortFilterStore = create<IArticleSortFilterStore>(
  (set) => ({
    sort: "new",

    setSort: (value) => set(() => ({ sort: value })),
  })
);

import { create } from "zustand";

export type TArticleSort = "new" | "popular";

interface IArticleSortFilterStore {
  sort: TArticleSort;
  page: number;

  setSort: (value: TArticleSort) => void;
  setPage: (value: number) => void;
}

export const useArticleSortFilterStore = create<IArticleSortFilterStore>(
  (set) => ({
    sort: "new",
    page: 1,

    setSort: (value) => set(() => ({ sort: value })),
    setPage: (value) => set(() => ({ page: value })),
  })
);

import { getPages } from "@/utils/getPages";

export const usePagination = (page: number, total: number) => {
  const visiblePages = getPages(page, total);

  return visiblePages;
};

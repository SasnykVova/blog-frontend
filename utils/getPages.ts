export const getPages = (page: number, total: number) => {
  const delta = 1;
  const pages = [];

  for (
    let i = Math.max(1, page - delta);
    i <= Math.min(total, page + delta);
    i++
  ) {
    pages.push(i);
  }

  return pages;
};

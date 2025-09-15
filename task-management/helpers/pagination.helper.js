module.exports = (PaginationComponent, query, CountRecord) => {
  if (query.page) {
    PaginationComponent.currentPage = parseInt(query.page);
  }
  if (query.limit) {
    PaginationComponent.limit = parseInt(query.limit);
  }
  PaginationComponent.skip =
    (PaginationComponent.currentPage - 1) * PaginationComponent.limit;
  const totalPage = Math.ceil(CountRecord / PaginationComponent.limit);
  PaginationComponent.totalPage = totalPage;
  return PaginationComponent;
};

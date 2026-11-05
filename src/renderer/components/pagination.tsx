import PaginationRequest from "../types/pagination.request";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pagination: PaginationRequest;
  setPagination: (pagination: PaginationRequest) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pagination,
  setPagination,
}) => {
  const pages: (number | "...")[] = [];
  const lastPage = totalPages - 1;

  const range = (start: number, count: number) =>
    Array.from({ length: count }, (_, i) => start + i);

  if (totalPages <= 7) {
    pages.push(...range(0, totalPages));
  } else if (currentPage <= 3) {
    pages.push(...range(0, 5), "...", lastPage);
  } else if (currentPage >= totalPages - 4) {
    pages.push(0, "...", ...range(totalPages - 5, 5));
  } else {
    pages.push(0, "...", ...range(currentPage - 1, 3), "...", lastPage);
  }

  return (
    <div className="w-element c1esqb5i c1tvv68f c1uwkgym c1yzk093 c13mh5yu cxfmyo2">
      <button
        type="button"
        key="chevron-left"
        disabled={currentPage === 0}
        onClick={() => setPagination({ ...pagination, page: currentPage - 1 })}
        className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 ctsx64m cicz1xm ci5e35e c1r3ir91 c1m9b46x c1lc1c7t cwxgsz c125mbkf c1p2fx3l cgq12ug"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-element c10v9x cjbuava lucide lucide-chevron-left"
        >
          <path d="m15 18-6-6 6-6" className="w-element"></path>
        </svg>
      </button>
      {pages.map((page, i) => {
        if (page === "...") {
          const previousPage = pages[i - 1] as number;
          const nextPage = pages[i + 1] as number;
          const jumpPage =
            previousPage > currentPage
              ? Math.floor((previousPage + nextPage) / 2)
              : Math.ceil((previousPage + nextPage) / 2);
          return (
            <button
              type="button"
              key={`ellipsis-${i}`}
              onClick={() => setPagination({ ...pagination, page: jumpPage })}
              className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 ctsx64m cicz1xm cicz1xm c1r3ir91 c1m9b46x c1lc1c7t cwxgsz c125mbkf c1p2fx3l cgq12ug"
            >
              ...
            </button>
          );
        } else {
          return (
            <button
              type="button"
              key={page}
              disabled={currentPage === page}
              onClick={() => setPagination({ ...pagination, page: page })}
              className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 ctsx64m cicz1xm ci5e35e c1r3ir91 c1m9b46x c1lc1c7t cwxgsz c1p2fx3l cgq12ug cgqluls cedv1w3"
            >
              {page + 1}
            </button>
          );
        }
      })}
      <button
        type="button"
        key="chevron-right"
        disabled={currentPage === totalPages - 1}
        onClick={() => setPagination({ ...pagination, page: currentPage + 1 })}
        className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 ctsx64m cicz1xm ci5e35e c1r3ir91 c1m9b46x c1lc1c7t cwxgsz c125mbkf c1p2fx3l cgq12ug"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-element c10v9x cjbuava lucide lucide-chevron-right"
        >
          <path d="m9 18 6-6-6-6" className="w-element"></path>
        </svg>
      </button>
    </div>
  );
};

export default Pagination;

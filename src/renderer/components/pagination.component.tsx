import PaginationRequest from "../types/pagination.request";
import Chevron from "../../assets/chevron.svg";

interface PaginationComponentProps {
  currentPage: number;
  totalPages: number;
  pagination: PaginationRequest;
  setPagination: (pagination: PaginationRequest) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  pagination,
  setPagination,
}: PaginationComponentProps) {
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
    <div className="flex gap-1">
      {totalPages > 0 && (
        <>
          <button
            key="chevron-left"
            type="button"
            disabled={currentPage === 0}
            onClick={() =>
              setPagination({ ...pagination, page: currentPage - 1 })
            }
            className="grid size-7 place-items-center rounded-md bg-muted text-muted-foregound hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <Chevron className="size-4 rotate-180" />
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
                  key={`ellipsis-${i}`}
                  type="button"
                  onClick={() =>
                    setPagination({ ...pagination, page: jumpPage })
                  }
                  className="grid size-7 place-items-center rounded-md bg-muted text-muted-foregound hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  ...
                </button>
              );
            } else {
              return (
                <button
                  key={page}
                  type="button"
                  disabled={currentPage === page}
                  onClick={() => setPagination({ ...pagination, page: page })}
                  className="grid size-7 place-items-center rounded-md bg-muted text-muted-foregound hover:bg-sidebar-accent hover:text-sidebar-accent-foreground disabled:bg-primary disabled:text-primary-foreground"
                >
                  {page + 1}
                </button>
              );
            }
          })}
          <button
            key="chevron-right"
            type="button"
            disabled={currentPage === totalPages - 1}
            onClick={() =>
              setPagination({ ...pagination, page: currentPage + 1 })
            }
            className="grid size-7 place-items-center rounded-md bg-muted text-muted-foregound hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <Chevron className="size-4" />
          </button>
        </>
      )}
    </div>
  );
}

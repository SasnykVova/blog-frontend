import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";
import { cn } from "@/lib/utils";

interface IPaginatorProps {
  isLoading?: boolean;
  visiblePages: number[];
  totalPages: number;
  page: number;
  setPage: (value: number) => void;
}

const Paginator: React.FunctionComponent<IPaginatorProps> = ({
  isLoading = false,
  visiblePages,
  totalPages,
  page,
  setPage,
}) => {
  if (isLoading || totalPages === 1) return;

  return (
    <Pagination className="mt-8">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className={cn(
              "cursor-pointer",
              page === 1 && "pointer-events-none opacity-50"
            )}
            onClick={(e) => {
              e.preventDefault();
              setPage(Math.max(1, page - 1));
            }}
            aria-disabled={page === 1}
          />
        </PaginationItem>

        {/* FIRST */}
        {visiblePages[0] > 1 && (
          <>
            <PaginationItem>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => setPage(1)}
              >
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          </>
        )}

        {/* CENTER */}
        {visiblePages.map((p) => (
          <PaginationItem key={p}>
            <PaginationLink
              className="cursor-pointer"
              isActive={page === p}
              onClick={() => setPage(p)}
            >
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* LAST */}
        {visiblePages.at(-1)! < totalPages && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => setPage(totalPages)}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            className={cn(
              "cursor-pointer",
              page === totalPages && "pointer-events-none opacity-50"
            )}
            onClick={(e) => {
              e.preventDefault();
              setPage(Math.min(totalPages, page + 1));
            }}
            aria-disabled={page === totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default Paginator;

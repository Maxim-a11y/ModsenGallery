import { useState, useMemo } from "react";

interface UsePaginationProps<T> {
  data?: T[];
  totalCount?: number;
  limit: number;
}

export const usePagination = <T>({
  data,
  totalCount,
  limit,
}: UsePaginationProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(() => {
    const count = totalCount ?? data?.length ?? 0;
    return Math.ceil(count / limit);
  }, [data?.length, totalCount, limit]);

  const startIndex = (currentPage - 1) * limit;

  const currentItems = useMemo(() => {
    if (!data) return [];
    return data.slice(startIndex, startIndex + limit);
  }, [data, startIndex, limit]);

  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(totalPages);
  }

  return {
    currentPage,
    setCurrentPage,
    totalPages,
    currentItems,
    startIndex,
  };
};

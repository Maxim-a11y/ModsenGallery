import type { Prod } from "../types/prod";

interface PageCalculationParams {
  limit: number;
  totalCount?: number;
  items?: Prod[];
}

export const calculateTotalPages = ({
  limit,
  totalCount,
  items,
}: PageCalculationParams): number => {
  if (totalCount !== undefined) {
    return Math.ceil(totalCount / limit);
  }

  if (items) {
    return Math.ceil(items.length / limit);
  }

  return 0;
};

export const getPagesArray = (totalPages: number) => {
  const result = [];

  for (let i = 0; i < totalPages; i++) {
    result.push(i + 1);
  }

  return result;
};

export const getVisiblePages = (
  pages: number[],
  currentPage: number,
  pageSize: number = 5,
): number[] => {
  const currentChunkIndex = Math.floor((currentPage - 1) / pageSize);
  const start = currentChunkIndex * pageSize;
  const end = start + pageSize;
  return pages.slice(start, end);
};

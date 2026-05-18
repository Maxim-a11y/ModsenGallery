export interface PaginationProps {
  totalPages: number;
  currentPage: number;
  setPage: (p: number) => void;
}

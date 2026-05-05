import type { FC } from "react";
import styles from "./Pagination.module.css";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";

interface PaginationProps {
  pages: number[];
  currentPage: number;
  setPage: (p: number) => void;
}

const Pagination: FC<PaginationProps> = ({ pages, currentPage, setPage }) => {
  const pageSize = 5;
  const currentChunkIndex = Math.floor((currentPage - 1) / pageSize);
  const start = currentChunkIndex * pageSize;
  const end = start + pageSize;
  const visiblePages = pages.slice(start, end);

  const goToPrev = () => {
    if (currentPage > 1) setPage(currentPage - 1);
  };

  const goToNext = () => {
    if (currentPage < pages.length) setPage(currentPage + 1);
  };

  return (
    <div className={styles.pagination}>
      <div className={styles["pagination-inner"]}>
        <button
          className={styles.prev}
          onClick={goToPrev}
          disabled={currentPage === 1}
        >
          <ArrowIcon width={24} height={24} color="#2C3144" rotation={-95} />
        </button>
        {visiblePages.map((p) => (
          <button
            className={
              currentPage === p
                ? `${styles.page} ${styles["page--active"]}`
                : styles.page
            }
            onClick={() => setPage(p)}
            key={p}
          >
            {p}
          </button>
        ))}
        <button
          className={styles.next}
          onClick={goToNext}
          disabled={currentPage === pages.length}
        >
          <ArrowIcon width={24} height={24} color="#2C3144" rotation={90} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;

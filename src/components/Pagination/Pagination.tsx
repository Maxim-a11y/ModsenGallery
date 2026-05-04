import type { FC } from "react";
import styles from "./Pagination.module.css";
import ArrowSvg from "../../assets/icons/arrow.svg?react";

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
          <ArrowSvg className={styles["prev-svg"]} />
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
          <ArrowSvg className={styles["next-svg"]} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;

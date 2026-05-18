import { useMemo, type FC } from "react";
import styles from "./Pagination.module.css";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";
import { getPagesArray, getVisiblePages } from "../../utils/page";
import type { PaginationProps } from "./Pagination.types";

const Pagination: FC<PaginationProps> = ({
  totalPages,
  currentPage,
  setPage,
}) => {
  const pagesArray = useMemo(() => getPagesArray(totalPages), [totalPages]);
  const visiblePages = getVisiblePages(pagesArray, currentPage);

  const goToPrev = () => {
    if (currentPage > 1) setPage(currentPage - 1);
  };

  const goToNext = () => {
    if (currentPage < totalPages) setPage(currentPage + 1);
  };

  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <div className={styles["pagination-inner"]}>
        <button
          className={
            currentPage === 1
              ? `${styles["prev-disabled"]} ${styles.prev}`
              : styles.prev
          }
          onClick={goToPrev}
          disabled={currentPage === 1}
        >
          <ArrowIcon
            classname={`${styles["arrow-icon"]} ${styles["arrow-icon--first"]}`}
          />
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
          className={
            currentPage === totalPages
              ? `${styles.next} ${styles["next-disabled"]}`
              : styles.next
          }
          onClick={goToNext}
          disabled={currentPage === totalPages}
        >
          <ArrowIcon
            classname={`${styles["arrow-icon"]} ${styles["arrow-icon--last"]}`}
          />
        </button>
      </div>
    </div>
  );
};

export default Pagination;

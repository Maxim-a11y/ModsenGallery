import type { FC } from "react";
import styles from "./CloseIcon.module.css";

const CloseIcon: FC = () => {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M13.0488 4.0127L9.06055 8L13.0488 11.9883L11.9883 13.0488L8 9.06055L4.0127 13.0488L2.95117 11.9883L6.93848 8L2.95117 4.0127L4.0127 2.95117L8 6.93848L11.9883 2.95117L13.0488 4.0127Z" />
    </svg>
  );
};

export default CloseIcon;

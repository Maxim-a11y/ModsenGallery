import type { FC } from "react";
import styles from "./ArrowIcon.module.css";
import type { ArrowIconProps } from "./ArrowIcon.types";

const ArrowIcon: FC<ArrowIconProps> = ({ classname = "" }) => {
  return (
    <svg
      className={`${styles.svg} ${classname}`}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M7.99999 7.36667L11.3 10.6667L12.2427 9.72401L7.99999 5.48134L3.75732 9.72401L4.69999 10.6667L7.99999 7.36667Z" />
    </svg>
  );
};

export default ArrowIcon;

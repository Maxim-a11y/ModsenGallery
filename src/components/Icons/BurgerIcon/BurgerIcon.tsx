import type { FC } from "react";
import styles from "./BurgerIcon.module.css";

const BurgerIcon: FC = () => {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14 12.083H2V10.583H14V12.083Z" />
      <path d="M14 8.75H2V7.25H14V8.75Z" />
      <path d="M14 5.41699H2V3.91699H14V5.41699Z" />
    </svg>
  );
};

export default BurgerIcon;

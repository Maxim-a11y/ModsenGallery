import { type FC, useState } from "react";
import styles from "./DropDown.module.css";

const DropDown: FC = () => {
  const [select, setSelect] = useState<string>("Sort by name");
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const selectHandler: React.MouseEventHandler<HTMLLIElement> = (e) => {
    setSelect(e.currentTarget.textContent);
    setShowSelect(false);
  };

  return (
    <div className={styles["dropdown"]}>
      <button
        className={
          showSelect
            ? `${styles["dropdown-btn"]} ${styles["dropdown-btn--active"]}`
            : styles["dropdown-btn"]
        }
        onClick={() => setShowSelect(!showSelect)}
      >
        <span className={styles["custom-option-selected"]}>{select}</span>
        <svg
          width="13"
          height="8"
          viewBox="0 0 13 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.364 4.95L11.314 0L12.728 1.414L6.364 7.778L0 1.414L1.414 0L6.364 4.95Z"
            fill="#898989"
          />
        </svg>
      </button>
      <ul
        className={
          showSelect
            ? `${styles["dropdown-options"]} ${styles["dropdown-options--active"]}`
            : styles["dropdown-options"]
        }
      >
        <li className={styles["dropdown-option"]} onClick={selectHandler}>
          Sort by name
        </li>
        <li className={styles["dropdown-option"]} onClick={selectHandler}>
          Sort by date
        </li>
      </ul>
    </div>
  );
};

export default DropDown;

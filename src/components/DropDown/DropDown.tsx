import { type FC, useState } from "react";
import styles from "./DropDown.module.css";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";
import type { DropDownProps, SortType } from "./DropDown.types";

const DropDown: FC<DropDownProps> = ({ options, onClick, value }) => {
  const currentOption = options.find((opt) => opt.type === value) || options[0];
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const selectHandler = (option: SortType) => {
    setShowSelect(false);
    onClick(option.type);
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
        <span className={styles["custom-option-selected"]}>
          {currentOption.name}
        </span>
        {showSelect ? (
          <ArrowIcon classname={`${styles["arrow-svg"]}`} />
        ) : (
          <ArrowIcon
            classname={`${styles["arrow-svg"]} ${styles["arrow-svg-active"]}`}
          />
        )}
      </button>
      <ul
        className={
          showSelect
            ? `${styles["dropdown-options"]} ${styles["dropdown-options--active"]}`
            : styles["dropdown-options"]
        }
      >
        {options.map((option) => (
          <li
            className={styles["dropdown-option"]}
            key={option.id}
            onClick={() => selectHandler(option)}
          >
            {option.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DropDown;

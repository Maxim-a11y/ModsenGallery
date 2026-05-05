import { type FC, useState } from "react";
import styles from "./DropDown.module.css";

interface SortType {
  type: string;
  name: string;
}

interface DropDownProps {
  options: SortType[];
  onClick: (value: string) => void;
  value: string;
}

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
        {options.map((option, index) => (
          <li
            className={styles["dropdown-option"]}
            onClick={() => selectHandler(option)}
            key={index}
          >
            {option.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DropDown;

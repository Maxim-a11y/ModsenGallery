import { type FC, useState } from "react";
import styles from "./DropDown.module.css";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";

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
        {showSelect ? (
          <ArrowIcon width={24} height={24} rotation={180} color="#898989" />
        ) : (
          <ArrowIcon width={24} height={24} color="#898989" />
        )}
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

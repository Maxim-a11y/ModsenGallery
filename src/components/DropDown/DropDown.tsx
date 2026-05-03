import { type FC, useState } from "react";
import styles from "./DropDown.module.css";
import { type Prod } from "../../utils/Prod";

interface SortType {
  type: string;
  name: string;
}

interface DropDownProps {
  options: SortType[];
  onClick: React.Dispatch<React.SetStateAction<keyof Prod | "">>;
}

const DropDown: FC<DropDownProps> = ({ options, onClick }) => {
  const [sortType, setSortType] = useState<SortType>({
    type: "name",
    name: "Sort by name",
  });
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const selectHandler = (option: SortType) => {
    setSortType(option);
    setShowSelect(false);
    onClick(option.type as keyof Prod);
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
          {sortType.name}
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

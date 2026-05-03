import type { FC } from "react";
import styles from "./Search.module.css";

interface SearchProps {
  placeholder: string;
}

const Search: FC<SearchProps> = ({ placeholder }) => {
  return (
    <div className={styles["input-wrapper"]}>
      <input className={styles.input} placeholder={placeholder} type="text" />
    </div>
  );
};

export default Search;

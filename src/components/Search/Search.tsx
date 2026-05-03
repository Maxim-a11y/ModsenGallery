import type { FC } from "react";
import styles from "./Search.module.css";

interface SearchProps {
  placeholder: string;
  onChange: (value: string) => void;
}

const Search: FC<SearchProps> = ({ placeholder, onChange }) => {
  return (
    <div className={styles["input-wrapper"]}>
      <input
        className={styles.input}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type="text"
      />
    </div>
  );
};

export default Search;

import { type FC } from "react";
import styles from "./Loader.module.css";
import LoaderIcon from "../../assets/img/Loader.svg?react";

const Loader: FC = () => {
  return (
    <div className={styles.loader}>
      <LoaderIcon className={styles.icon} />
    </div>
  );
};

export default Loader;

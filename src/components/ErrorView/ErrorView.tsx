import styles from "./ErrorView.module.css";
import NotFoundBg from "../../assets/img/not-found-bg.png";
import type { FC } from "react";
import Button from "../Button/Button";

interface ErrorViewProps {
  msg: string;
  onRetry?: () => void;
}

const ErrorView: FC<ErrorViewProps> = ({ msg, onRetry }) => {
  return (
    <div className={styles.error}>
      <div className="container">
        <h1 className={styles.title}>Something went wrong</h1>
        <p className={`${styles.text}`}>{msg}</p>
        {onRetry && (
          <div className={styles.button}>
            <Button content="Retry" callback={onRetry} />
          </div>
        )}
        <img className={styles.img} src={NotFoundBg} />
      </div>
    </div>
  );
};

export default ErrorView;

import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Button.module.css";

interface ButtonProps {
  content: string;
  path?: string;
  callback?: () => void;
}

const Button: FC<ButtonProps> = ({ content, path, callback }) => {
  const navigate = useNavigate();

  const onClick = () => {
    if (path) navigate(`/${path}`);
    if (callback) callback();
  };

  return (
    <button className={styles.button} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;

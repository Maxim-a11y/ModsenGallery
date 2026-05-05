import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Button.module.css";

interface ButtonProps {
  content: string;
  path?: string;
}

const Button: FC<ButtonProps> = ({ content, path }) => {
  const navigate = useNavigate();

  const route = () => {
    if (path) navigate(`/${path}`);
  };

  return (
    <button className={styles.button} onClick={route}>
      {content}
    </button>
  );
};

export default Button;

import type { FC } from "react";
import { Link } from "react-router-dom";
import styles from "./MenuButton.module.css";

export interface MenuButtonProps {
  title: string;
  link: string;
  svg: React.ReactNode;
  active?: boolean;
}

const MenuButton: FC<MenuButtonProps> = ({ title, link, svg, active }) => {
  return (
    <Link
      to={link}
      className={
        active ? `${styles.link} ${styles["link--active"]}` : styles.link
      }
    >
      {svg}
      <span>{title}</span>
    </Link>
  );
};

export default MenuButton;

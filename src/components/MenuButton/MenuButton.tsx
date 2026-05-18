import type { FC } from "react";
import { Link } from "react-router-dom";
import styles from "./MenuButton.module.css";
import type { MenuButtonProps } from "./MenuButton.types";

const MenuButton: FC<MenuButtonProps> = ({
  title,
  link,
  svg,
  active,
  svgActive,
}) => {
  return (
    <Link
      to={link}
      className={
        active ? `${styles.link} ${styles["link--active"]}` : styles.link
      }
    >
      {active ? svgActive : svg}
      <span>{title}</span>
    </Link>
  );
};

export default MenuButton;

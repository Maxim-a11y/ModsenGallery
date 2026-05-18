import { useState } from "react";
import type { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuButton from "../MenuButton/MenuButton";
import LogoSvg from "../../assets/img/Logo.svg?react";
import styles from "./Header.module.css";
import { nav } from "./Header.constants";

const Header: FC = () => {
  const [toggleBurger, setToggleBurger] = useState<boolean>(false);
  const { pathname } = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <h1 className="logo">
              <Link to="/Images">
                <LogoSvg />
              </Link>
            </h1>
            <button
              className={
                toggleBurger
                  ? `${styles["burger-button"]} ${styles["burger-button--active"]}`
                  : styles["burger-button"]
              }
              onClick={() => setToggleBurger(!toggleBurger)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
          <nav
            className={
              toggleBurger
                ? `${styles.nav} ${styles["nav--active"]}`
                : styles.nav
            }
          >
            <ul className={styles.list}>
              {nav.map((item) => (
                <li className={styles["list-item"]} key={item.id}>
                  <MenuButton
                    id={item.id}
                    title={item.title}
                    link={item.link}
                    svg={item.svg}
                    svgActive={item.svgActive}
                    active={item.active ? item.active : pathname === item.link}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

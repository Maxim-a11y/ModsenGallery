import type { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuButton from "../MenuButton/MenuButton";
import type { MenuButtonProps } from "../MenuButton/MenuButton";
import ImagesSvg from "../../assets/icons/Images.svg?react";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import LogoSvg from "../../assets/img/Logo.svg?react";
import styles from "./Header.module.css";

const Header: FC = () => {
  const { pathname } = useLocation();

  const nav: MenuButtonProps[] = [
    { title: "Images", link: "/Images", svg: <ImagesSvg /> },
    { title: "Favourites", link: "/Favourites", svg: <FavouritesSvg /> },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.inner}>
          <h1 className="logo">
            <Link to="/Images">
              <LogoSvg />
            </Link>
          </h1>
          <nav>
            <ul className={styles.list}>
              {nav.map((item, index) => (
                <li key={index}>
                  <MenuButton
                    title={item.title}
                    link={item.link}
                    svg={item.svg}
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

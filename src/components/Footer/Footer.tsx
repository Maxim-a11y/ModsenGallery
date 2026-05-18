import type { FC } from "react";
import styles from "./Footer.module.css";
import LogoSvg from "../../assets/img/Logo2.svg?react";
import { Link } from "react-router-dom";
import { SOCIAL_NETWORKS, NAVIGATION_SECTIONS } from "./Footer.constants";

const Footer: FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles["footer-top"]}>
          <h1 className={styles.logo}>
            <Link to="/Images">
              <LogoSvg />
            </Link>
          </h1>
          <ul className={styles["list-social"]}>
            {SOCIAL_NETWORKS.map((socialItem) => (
              <li className={styles["list-item"]} key={socialItem.id}>
                <Link to={socialItem.url}>{socialItem.icon}</Link>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.info}>
          We have images that capture every mood and inspire every vision. From
          breathtaking landscapes to vibrant portraits.
        </p>

        <div className={styles["footer-bottom"]}>
          {NAVIGATION_SECTIONS.map((section) => (
            <div className={styles.col} key={section.id}>
              <h2 className={styles.title}>{section.title}</h2>
              <ul className={styles.list}>
                {section.links.map((link) => (
                  <li key={link.id}>
                    <Link to={link.url} className={styles["list-link"]}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <small className={styles.rights}>
          Modsen.gallery © 2000-2026, All Rights Reserved
        </small>
      </div>
    </footer>
  );
};

export default Footer;

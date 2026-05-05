import type { FC } from "react";
import styles from "./Footer.module.css";
import LogoSvg from "../../assets/img/Logo2.svg?react";
import YouTubeIcon from "../Icons/YouTubeIcon/YouTubeIcon";
import InstagramIcon from "../Icons/InstagramIcon/InstagramIcon";
import LinkedInIcon from "../Icons/LinkedInIcon/LinkedlnIcon";
import { Link } from "react-router-dom";

interface socialLink {
  icon: React.ReactNode;
  url: string;
}

const Footer: FC = () => {
  const socialNetworks: socialLink[] = [
    {
      url: "https://www.instagram.com/modsencompany/",
      icon: <InstagramIcon width={24} height={24} color="#f17900" />,
    },
    {
      url: "https://www.linkedin.com/uas/login?session_redirect=%2Fcompany%2F68534117",
      icon: <LinkedInIcon width={24} height={24} color="#f17900" />,
    },
    {
      url: "https://www.youtube.com/@modsencompany/featured",
      icon: <YouTubeIcon width={24} height={24} color="#f17900" />,
    },
  ];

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
            {socialNetworks.map(({ url, icon }, index) => (
              <li className={styles["list-item"]} key={index}>
                <Link to={url}>{icon}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.info}>
          We have images that capture every mood and inspire every vision. From
          breathtaking landscapes to vibrant portraits.
        </p>
        <div className={styles["footer-bottom"]}>
          <div className={styles.col}>
            <h2 className={styles.title}>Company</h2>
            <ul className={styles.list}>
              <li>
                <Link to="/About" className={styles["list-link"]}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/Features" className={styles["list-link"]}>
                  Features
                </Link>
              </li>
              <li>
                <Link to="/Works" className={styles["list-link"]}>
                  Works
                </Link>
              </li>
              <li>
                <Link to="/Career" className={styles["list-link"]}>
                  Career
                </Link>
              </li>
            </ul>
          </div>
          <div className={styles.col}>
            <h2 className={styles.title}>Help</h2>
            <ul className={styles.list}>
              <li>
                <Link to="/Company support" className={styles["list-link"]}>
                  Company support
                </Link>
              </li>
              <li>
                <Link to="/Delivery details" className={styles["list-link"]}>
                  Delivery details
                </Link>
              </li>
              <li>
                <Link to="/Terms & conditions" className={styles["list-link"]}>
                  Terms & conditions
                </Link>
              </li>
              <li>
                <Link to="/Privacy policy" className={styles["list-link"]}>
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <small className={styles.rights}>
          Modsen.gallery © 2000-2026, All Rights Reserved
        </small>
      </div>
    </footer>
  );
};

export default Footer;

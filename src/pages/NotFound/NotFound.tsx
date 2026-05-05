import type { FC } from "react";
import styles from "./NotFound.module.css";
import Illustration from "../../assets/img/Illustration.jpg";
import Button from "../../components/Button/Button";

const NotFound: FC = () => {
  return (
    <section className={styles["not-found"]}>
      <div className="container">
        <h2 className={styles.title}>404 NOT FOUND</h2>
        <p className={styles.text}>
          The page was not found, please proceed your journey by
        </p>
        <div className={styles.navigate}>
          <Button content="Go to Images" path="/Images" />
          <Button content="Go to Favorites" path="/Favourites" />
        </div>
        <img className={styles.img} src={Illustration} alt="" />
      </div>
    </section>
  );
};

export default NotFound;

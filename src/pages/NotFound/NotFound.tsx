import type { FC } from "react";
import styles from "./NotFound.module.css";
import Illustration from "../../assets/img/Illustration.jpg";
import { useNavigate } from "react-router-dom";

const NotFound: FC = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["not-found"]}>
      <div className="container">
        <h2 className={styles.title}>404 NOT FOUND</h2>
        <p className={styles.text}>
          The page was not found, please proceed your journey by
        </p>
        <div className={styles.navigate}>
          <button className={styles.button} onClick={() => navigate("/Images")}>
            Go to Images
          </button>
          <button
            className={styles.button}
            onClick={() => navigate("/Favourites")}
          >
            Go to Favorites
          </button>
        </div>
        <img className={styles.img} src={Illustration} alt="" />
      </div>
    </section>
  );
};

export default NotFound;

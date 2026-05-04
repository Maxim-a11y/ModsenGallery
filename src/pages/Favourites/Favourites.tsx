import type { FC } from "react";
import styles from "./Favourites.module.css";
import emptyBg from "../../assets/img/empty-bg.png";

const Favourites: FC = () => {
  return (
    <section className={styles.favourites}>
      <div className="container">
        <div className={styles["favourites-inner"]}>
          <h2 className={styles.title}>Favorite images</h2>
          <div className={styles["empty-page"]}>
            <p className={styles["empty-page-text"]}>
              Your favorites list is empty
            </p>
            <img className={styles["empty-page-img"]} src={emptyBg} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Favourites;

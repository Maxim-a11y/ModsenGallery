import type { FC } from "react";
import styles from "./ImageCard.module.css";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import FavouritesSvgFilled from "../../assets/icons/Favourite-filled.svg?react";
import type { Prod } from "../../utils/prod";

interface ImageCardProps {
  prod: Prod;
}

const ImageCard: FC<ImageCardProps> = ({ prod }) => {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-top"]}>
        <img className={styles["card-img"]} src={prod.url} alt="" />
      </div>
      <div className={styles["card-bottom"]}>
        <h3 className={styles["card-title"]}>{prod.name}</h3>
        <div className={styles["favorite-button"]}>
          <FavouritesSvg className={`${styles["svg"]} ${styles["outline"]}`} />
          <FavouritesSvgFilled
            className={`${styles["svg"]} ${styles["filled"]}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ImageCard;

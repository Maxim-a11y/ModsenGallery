import type { FC } from "react";
import styles from "./ImageCard.module.css";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import type { Prod } from "../../utils/Prod";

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
        <FavouritesSvg className={styles["card-svg"]} />
      </div>
    </div>
  );
};

export default ImageCard;

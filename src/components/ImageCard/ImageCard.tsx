import type { FC } from "react";
import styles from "./ImageCard.module.css";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import FavouritesSvgFilled from "../../assets/icons/Favourite-filled.svg?react";
import type { Prod } from "../../utils/Prod";

interface ImageCardProps {
  prod: Prod;
  isFavourite: boolean;
  onToggleFavourite: (e: React.MouseEvent) => void;
}

const ImageCard: FC<ImageCardProps> = ({
  prod,
  isFavourite,
  onToggleFavourite,
}) => {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-top"]}>
        <img className={styles["card-img"]} src={prod.url} alt="" />
      </div>
      <div className={styles["card-bottom"]}>
        <h3 className={styles["card-title"]}>{prod.name}</h3>
        <div className={styles["favorite-button"]} onClick={onToggleFavourite}>
          {isFavourite ? (
            <FavouritesSvgFilled
              className={`${styles["svg"]} ${styles["filled"]}`}
            />
          ) : (
            <FavouritesSvg
              className={`${styles["svg"]} ${styles["outline"]}`}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;

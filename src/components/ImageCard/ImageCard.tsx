import type { FC } from "react";
import styles from "./ImageCard.module.css";
import {
  FavoriteIconEmpty,
  FavoriteIconFill,
} from "../Icons/FavouriteIcon/FavouriteIcon";
import type { ImageCardProps } from "./ImageCard.types";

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
            <FavoriteIconFill
              isActive={true}
              classname={styles["favourite-svg"]}
            />
          ) : (
            <FavoriteIconEmpty
              isActive={false}
              classname={styles["favourite-svg"]}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;

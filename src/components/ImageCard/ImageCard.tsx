import type { FC } from "react";
import styles from "./ImageCard.module.css";
import {
  FavoriteIconEmpty,
  FavoriteIconFill,
} from "../Icons/FavouriteIcon/FavouriteIcon";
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
            <FavoriteIconFill width={24} height={24} color="#f17900" />
          ) : (
            <FavoriteIconEmpty width={24} height={24} color="#f17900" />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;

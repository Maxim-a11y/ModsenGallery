import styles from "./Popup.module.css";
import type { Prod } from "../../utils/Prod";
import type { FC } from "react";
import {
  FavoriteIconEmpty,
  FavoriteIconFill,
} from "../Icons/FavouriteIcon/FavouriteIcon";
import Loader from "../Loader/Loader";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";

interface PopupProps {
  option: Prod;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  isLoading: boolean;
  isFavourite: boolean;
  onToggleFavourite: (e: React.MouseEvent) => void;
}

const Popup: FC<PopupProps> = ({
  option,
  onClose,
  onNext,
  onPrev,
  isLoading,
  isFavourite,
  onToggleFavourite,
}) => {
  return (
    <div className={styles.popup} onClick={onClose}>
      <div className={styles.container} onClick={(e) => e.stopPropagation()}>
        {isLoading ? (
          <Loader />
        ) : (
          <div className="inner">
            <div className={styles["popup-top"]}>
              <button className={styles["close"]} onClick={onClose}>
                <span></span>
                <span></span>
              </button>
            </div>
            <div className={styles["prod-inner"]}>
              <button className={styles.button} onClick={onPrev}>
                <ArrowIcon width={24} height={24} rotation={-90} />
              </button>
              <div className={styles["popup-content"]}>
                <img className={styles.img} src={option.url} alt="" />
                <div className={styles["popup-bottom"]}>
                  <h2 className={styles.title}>{option.name}</h2>
                  <div
                    className={styles["favorite-button"]}
                    onClick={onToggleFavourite}
                  >
                    {isFavourite ? (
                      <FavoriteIconFill
                        width={24}
                        height={24}
                        color="#f17900"
                      />
                    ) : (
                      <FavoriteIconEmpty
                        width={24}
                        height={24}
                        color="#f17900"
                      />
                    )}
                  </div>
                </div>
              </div>
              <button className={styles.button} onClick={onNext}>
                <ArrowIcon width={24} height={24} rotation={90} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;

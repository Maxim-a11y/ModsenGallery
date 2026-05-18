import styles from "./Popup.module.css";
import type { FC } from "react";
import {
  FavoriteIconEmpty,
  FavoriteIconFill,
} from "../Icons/FavouriteIcon/FavouriteIcon";
import Loader from "../Loader/Loader";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";
import CloseIcon from "../Icons/CloseIcon/CloseIcon";
import type { PopupProps } from "./Popup.types";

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
          <div className={styles.inner}>
            <div className={styles["popup-top"]}>
              <button className={styles["close"]} onClick={onClose}>
                <CloseIcon />
              </button>
            </div>
            <div className={styles["prod-inner"]}>
              <button
                className={`${styles.button} ${styles.prev}`}
                onClick={onPrev}
              >
                <ArrowIcon
                  classname={`${styles["arrow-icon"]} ${styles["arrow-icon--first"]}`}
                />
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
                        classname={styles["favourite-svg"]}
                        isActive={false}
                      />
                    ) : (
                      <FavoriteIconEmpty
                        classname={styles["favourite-svg"]}
                        isActive={true}
                      />
                    )}
                  </div>
                </div>
              </div>
              <button
                className={`${styles.button} ${styles.next}`}
                onClick={onNext}
              >
                <ArrowIcon
                  classname={`${styles["arrow-icon"]} ${styles["arrow-icon--last"]}`}
                />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;

import styles from "./Popup.module.css";
import ArrowSvg from "../../assets/icons/arrow.svg?react";
import type { Prod } from "../../utils/Prod";
import type { FC } from "react";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import FavouritesSvgFilled from "../../assets/icons/Favourite-filled.svg?react";
import Loader from "../Loader/Loader";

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
                <ArrowSvg className={styles.prev} />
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
              <button className={styles.button} onClick={onNext}>
                <ArrowSvg className={styles.next} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;

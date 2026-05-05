import styles from "./Popup.module.css";
import type { Prod } from "../../utils/prod";
import type { FC } from "react";
import {
  FavoriteIconEmpty,
  FavoriteIconFill,
} from "../Icons/FavouriteIcon/FavouriteIcon";
import Loader from "../Loader/Loader";
import ArrowIcon from "../Icons/ArrowIcon/ArrowIcon";
import CloseIcon from "../Icons/CloseIcon/CloseIcon";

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
          <div className={styles.inner}>
            <div className={styles["popup-top"]}>
              <button className={styles["close"]} onClick={onClose}>
                <CloseIcon width={32} height={32} color="#fff" />
              </button>
            </div>
            <div className={styles["prod-inner"]}>
              <button
                className={`${styles.button} ${styles.prev}`}
                onClick={onPrev}
              >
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
              <button
                className={`${styles.button} ${styles.next}`}
                onClick={onNext}
              >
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

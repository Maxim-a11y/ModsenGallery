import type { FC } from "react";
import styles from "./Favourites.module.css";
import emptyBg from "../../assets/img/empty-bg.png";
import { useAppSelector } from "../../store/hooks";
import ImageCard from "../../components/ImageCard/ImageCard";
import Popup from "../../components/Popup/Popup";
import { useImagePopup } from "../../hooks/useImagePopup";
import { useFavourite } from "../../hooks/useFavourite";

const Favourites: FC = () => {
  const { isFavourite, toggle } = useFavourite();
  const favoriteItems = useAppSelector((state) => state.favourites.items);

  const {
    selectedProd,
    isStepLoading,
    handleNext,
    handlePrev,
    openPopup,
    closePopup,
  } = useImagePopup(favoriteItems);

  return (
    <section className={styles.favourites}>
      <div className="container">
        <div className={styles["favourites-inner"]}>
          <h2 className={styles.title}>Favorite images</h2>
          {favoriteItems.length === 0 ? (
            <div className={styles["empty-page"]}>
              <p className={styles["empty-page-text"]}>
                Your favorites list is empty
              </p>
              <img className={styles["empty-page-img"]} src={emptyBg} alt="" />
            </div>
          ) : (
            <div className={styles.catalog}>
              <div className={styles["catalog-cards"]}>
                {favoriteItems.map((prod, index) => (
                  <div key={prod.id} onClick={() => openPopup(index)}>
                    <ImageCard
                      prod={prod}
                      isFavourite={isFavourite(prod.id)}
                      onToggleFavourite={(e) => {
                        e.stopPropagation();
                        toggle(prod);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {selectedProd && (
        <Popup
          option={selectedProd}
          onClose={closePopup}
          onNext={handleNext}
          onPrev={handlePrev}
          isLoading={isStepLoading}
          isFavourite={isFavourite(selectedProd.id)}
          onToggleFavourite={() => toggle(selectedProd)}
        />
      )}
    </section>
  );
};

export default Favourites;

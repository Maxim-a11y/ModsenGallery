import { useEffect, type FC } from "react";
import styles from "./Images.module.css";
import Search from "../../components/Search/Search";
import DropDown from "../../components/DropDown/DropDown";
import ImageCard from "../../components/ImageCard/ImageCard";
import { getPagesArray } from "../../utils/page";
import Pagination from "../../components/Pagination/Pagination";
import Loader from "../../components/Loader/Loader";
import NotFoundImg from "../../assets/img/not-found-bg.png";
import Popup from "../../components/Popup/Popup";
import { useImagesData } from "../../hooks/useImagesData";
import { useImagePopup } from "../../hooks/useImagePopup";
import { useFavourite } from "../../hooks/useFavourite";

const Images: FC = () => {
  const { isFavourite, toggle } = useFavourite();

  const {
    prods,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    sortType,
    setSortType,
    page,
    setPage,
    totalPages,
  } = useImagesData();

  const {
    isStepLoading,
    handleNext,
    handlePrev,
    openPopup,
    closePopup,
    selectedProd,
  } = useImagePopup(prods);

  useEffect(() => {
    closePopup();
  }, [searchQuery, sortType, page]);

  const pagesArray = getPagesArray(totalPages);

  if (error) {
    throw new Error(error);
  }

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles["section-top"]}>
          <h2 className={styles.title}>Let's find some images here!</h2>
          <Search placeholder="Search" onChange={setSearchQuery} />
        </div>
        {isLoading ? (
          <Loader />
        ) : prods.length === 0 ? (
          <div className={styles["not-found"]}>
            <p className={styles.text}>No result for your search</p>
            <img className={styles["not-found-img"]} src={NotFoundImg} alt="" />
          </div>
        ) : (
          <div className={styles.catalog}>
            <div className={styles["catalog-top"]}>
              <h3 className={styles.logo}>Results</h3>
              <DropDown
                options={[
                  { type: "name", name: "Sort by name" },
                  { type: "data", name: "Sort by date" },
                ]}
                onClick={setSortType}
                value={sortType}
              />
            </div>
            <div className={styles["catalog-cards"]}>
              {prods.map((prod, index) => (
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
            <Pagination
              setPage={setPage}
              currentPage={page}
              pages={pagesArray}
            />
          </div>
        )}
      </div>
      {selectedProd && (
        <Popup
          option={selectedProd}
          onClose={closePopup}
          onNext={handleNext}
          onPrev={handlePrev}
          isLoading={isStepLoading}
          isFavourite={isFavourite(selectedProd.id)}
          onToggleFavourite={(e) => {
            e.stopPropagation();
            toggle(selectedProd);
          }}
        />
      )}
    </section>
  );
};

export default Images;

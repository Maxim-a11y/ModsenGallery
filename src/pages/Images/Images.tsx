import { useState, type FC } from "react";
import styles from "./Images.module.css";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import exampleImg from "../../assets/img/exampleImg.png";

interface ExampleFields {
  img: string;
  title: string;
  svg: React.ReactNode;
}

const Images: FC = () => {
  const example: ExampleFields = {
    img: exampleImg,
    title: "Development",
    svg: <FavouritesSvg className={styles.svg} />,
  };

  const [select, setSelect] = useState<string>("Sort by name");
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const selectHandler: React.MouseEventHandler<HTMLLIElement> = (e) => {
    setSelect(e.currentTarget.textContent);
    setShowSelect(false);
  };

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles["section-top"]}>
          <h2 className={styles.title}>Let's find some images here!</h2>
          <div className={styles["input-wrapper"]}>
            <input className={styles.input} placeholder="Search" type="text" />
          </div>
        </div>
        <div className={styles.catalog}>
          <div className={styles["catalog-top"]}>
            <h3 className={styles.logo}>Results</h3>
            <div className={styles["custom-select"]}>
              <button
                className={styles["custom-select-btn"]}
                onClick={() => setShowSelect(!showSelect)}
              >
                <span className={styles["custom-option-selected"]}>
                  {select}
                </span>
                <svg
                  width="13"
                  height="8"
                  viewBox="0 0 13 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.364 4.95L11.314 0L12.728 1.414L6.364 7.778L0 1.414L1.414 0L6.364 4.95Z"
                    fill="#898989"
                  />
                </svg>
              </button>
              <ul
                className={
                  showSelect
                    ? `${styles["select-options"]} ${styles["select-options--active"]}`
                    : styles["select-options"]
                }
              >
                <li className={styles["select-option"]} onClick={selectHandler}>
                  Sort by name
                </li>
                <li className={styles["select-option"]} onClick={selectHandler}>
                  Sort by date
                </li>
              </ul>
            </div>
          </div>
          <div className={styles["catalog-cards"]}>
            <div className={styles["catalog-card"]}>
              <div className={styles["catalog-card-top"]}>
                <img
                  className={styles["catalog-card-img"]}
                  src={example.img}
                  alt=""
                />
              </div>
              <div className={styles["catalog-card-bottom"]}>
                <h3 className={styles["catalog-card-title"]}>
                  {example.title}
                </h3>
                {example.svg}
              </div>
            </div>
            <div className={styles["catalog-card"]}>
              <img
                className={styles["catalog-card-img"]}
                src={example.img}
                alt=""
              />
              <div className={styles["catalog-card-bottom"]}>
                <h3 className={styles["catalog-card-title"]}>
                  {example.title}
                </h3>
                {example.svg}
              </div>
            </div>
            <div className={styles["catalog-card"]}>
              <img
                className={styles["catalog-card-img"]}
                src={example.img}
                alt=""
              />
              <div className={styles["catalog-card-bottom"]}>
                <h3 className={styles["catalog-card-title"]}>
                  {example.title}
                </h3>
                {example.svg}
              </div>
            </div>
            <div className={styles["catalog-card"]}>
              <img
                className={styles["catalog-card-img"]}
                src={example.img}
                alt=""
              />
              <div className={styles["catalog-card-bottom"]}>
                <h3 className={styles["catalog-card-title"]}>
                  {example.title}
                </h3>
                {example.svg}
              </div>
            </div>
            <div className={styles["catalog-card"]}>
              <img
                className={styles["catalog-card-img"]}
                src={example.img}
                alt=""
              />
              <div className={styles["catalog-card-bottom"]}>
                <h3 className={styles["catalog-card-title"]}>
                  {example.title}
                </h3>
                {example.svg}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Images;

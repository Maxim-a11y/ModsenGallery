import { type FC } from "react";
import styles from "./Images.module.css";
import FavouritesSvg from "../../assets/icons/Favourite.svg?react";
import exampleImg from "../../assets/img/exampleImg.png";
import Search from "../../components/Search/Search";
import DropDown from "../../components/DropDown/DropDown";
import ImageCard from "../../components/ImageCard/ImageCard";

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

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles["section-top"]}>
          <h2 className={styles.title}>Let's find some images here!</h2>
          <Search placeholder="Search" />
        </div>
        <div className={styles.catalog}>
          <div className={styles["catalog-top"]}>
            <h3 className={styles.logo}>Results</h3>
            <DropDown />
          </div>
          <div className={styles["catalog-cards"]}>
            <ImageCard
              title={example.title}
              img={example.img}
              svg={example.svg}
            />
            <ImageCard
              title={example.title}
              img={example.img}
              svg={example.svg}
            />
            <ImageCard
              title={example.title}
              img={example.img}
              svg={example.svg}
            />
            <ImageCard
              title={example.title}
              img={example.img}
              svg={example.svg}
            />
            <ImageCard
              title={example.title}
              img={example.img}
              svg={example.svg}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Images;

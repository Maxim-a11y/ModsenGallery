import { useState, type FC } from "react";
import styles from "./Images.module.css";
import Search from "../../components/Search/Search";
import DropDown from "../../components/DropDown/DropDown";
import ImageCard from "../../components/ImageCard/ImageCard";
import type { Prod } from "../../utils/Prod";
import exampleImg from "../../assets/img/exampleImg.png";
import { useSort } from "../../hooks/useSort";
import { useSearch } from "../../hooks/useSearch";

const data: Prod[] = [
  { id: 1, name: "Develorcpment", url: exampleImg, date: "07.05.2018" },
  { id: 2, name: "Develordpment", url: exampleImg, date: "07.05.2013" },
  { id: 3, name: "Developdment", url: exampleImg, date: "07.02.2018" },
  { id: 4, name: "Developmment", url: exampleImg, date: "01.05.2015" },
  { id: 5, name: "Developcment", url: exampleImg, date: "19.04.2022" },
];

const Images: FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortType, setSortType] = useState<keyof Prod | "">("name");
  const searchedProds = useSearch(data, searchQuery);
  const sortedProds = useSort(searchedProds, sortType);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles["section-top"]}>
          <h2 className={styles.title}>Let's find some images here!</h2>
          <Search placeholder="Search" onChange={setSearchQuery} />
        </div>
        <div className={styles.catalog}>
          <div className={styles["catalog-top"]}>
            <h3 className={styles.logo}>Results</h3>
            <DropDown
              options={[
                { type: "name", name: "Sort by name" },
                { type: "data", name: "Sort by data" },
              ]}
              onClick={setSortType}
            />
          </div>
          <div className={styles["catalog-cards"]}>
            {sortedProds.map((prod) => (
              <ImageCard prod={prod} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Images;

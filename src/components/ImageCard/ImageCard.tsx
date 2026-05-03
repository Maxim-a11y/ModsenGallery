import type { FC } from "react";
import styles from "./ImageCard.module.css";

interface ImageCardProps {
  img: string;
  title: string;
  svg: React.ReactNode;
}

const ImageCard: FC<ImageCardProps> = ({ title, img, svg }) => {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-top"]}>
        <img className={styles["card-img"]} src={img} alt="" />
      </div>
      <div className={styles["card-bottom"]}>
        <h3 className={styles["card-title"]}>{title}</h3>
        {svg}
      </div>
    </div>
  );
};

export default ImageCard;

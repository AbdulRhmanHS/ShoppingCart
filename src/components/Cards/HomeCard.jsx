import Button from "../Buttons/Button.jsx";
import styles from "./HomeCard.module.css";

export default function HomeCard({ imageURL, title, price, description }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageURL} className={styles.upperImage} />
      </div>
      <div className={styles.lowerContent}>
        <div className={styles.titlePrice}>
          <p className={styles.title}>{title}</p>
          <p className={styles.price}>${price}</p>
        </div>
        <p className={styles.description}>{description}</p>
        <Button type="tertiary" text="VIEW IN SHOP" fontSize="0.9rem" />
      </div>
    </article>
  );
}

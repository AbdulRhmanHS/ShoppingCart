import Button from "../Buttons/Button.jsx";
import styles from "./HomeCard.module.css";

export default function HomeCard({ imageURL, title, price, description }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageURL} className={styles.upperImage} alt={title} />
      </div>
      <div className={styles.lowerContent}>
        <div className={styles.titlePrice}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.price}>${price}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <Button type="tertiary" text="VIEW IN SHOP" fontSize="0.9rem" />
      </div>
    </article>
  );
}

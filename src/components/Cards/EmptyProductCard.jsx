import styles from "./EmptyProductCard.module.css";

export default function EmptyProductCard() {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <div className={styles.imageBg}>
          <div className={styles.upperImage}></div>
          <div className={styles.category}></div>
        </div>
      </div>
      <div className={styles.lowerContent}>
        <div>
          <div className={styles.rating}>
            <span></span>
          </div>
          <div className={styles.productTitle}></div>
        </div>
        <div className={styles.priceAndButton}>
          <span className={styles.price}></span>
          <div className={styles.addBtn}></div>
        </div>
      </div>
    </div>
  );
}

import EmptyProductCard from "../components/Cards/EmptyProductCard";
import styles from "./Loading.module.css";

export default function Loading() {
  return (
    <div data-testid="loading">
      <section className={styles.outerContainer}>
        <div className={styles.innerContainer}>
          <div className={styles.organize}>
            <div className={styles.itemClasses}>
              {[...Array(5)].map((_, index) => (
                <div key={index}></div>
              ))}
            </div>

            <div className={styles.sortSelect}>
              <div></div>
            </div>
          </div>

          <div className={styles.itemGrid}>
            {[...Array(8)].map((_, index) => (
              <EmptyProductCard key={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import Button from "../components/Buttons/Button.jsx";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.heroMainText}>
          Curated essentials for everyday living.
        </h1>
        <p className={styles.heroSubText}>
          A lightweight practice mock store built with React & React Router.
          Browse 20 curated mock products fetched via API.
        </p>
        <div className={styles.heroBtns}>
          <Button type="main" text="Explore Products" />
          <Button type="secondary" text="View Sorce Repo" />
        </div>
      </section>
    </>
  );
}

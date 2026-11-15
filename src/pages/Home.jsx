import Button from "../components/Buttons/Button.jsx";
import HomeCard from "../components/Cards/HomeCard.jsx";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.heroContainer}>
        <div className={styles.hero}>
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
        </div>
      </section>
      <section className={styles.showcase}>
        <div className={styles.showcaseInner}>
          <div className={styles.showcaseHeader}>
            <h1>Essentials Everyday Objects</h1>{" "}
            <a href="#">View all 20 products</a>
          </div>

          <div className={styles.cards}>
            <HomeCard
              imageURL="mug.jpg"
              title="Kanto Ceramic Mug"
              price="32.00"
              description="Matte-glazed artisanal stoneware vessel"
            />
            <HomeCard
              imageURL="notebook.jpg"
              title="Grid Paper Notebook"
              price="24.00"
              description="120gsm recycled dot matrix pages"
            />
            <HomeCard
              imageURL="bag.jpg"
              title="Raw Canvas Tote"
              price="48.00"
              description="Heavyweight organic unbleached cotton"
            />
            <HomeCard
              imageURL="lamp.jpg"
              title="Linear Task Lamp"
              price="110.00"
              description="Spun aluminum shade with swivel base"
            />
          </div>
        </div>
      </section>
    </>
  );
}

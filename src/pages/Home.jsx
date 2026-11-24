import { Link, useNavigate } from "react-router";
import { ArrowRight, MoveUpRight, SquareTerminal } from "lucide-react";
import Button from "../components/Buttons/Button.jsx";
import HomeCard from "../components/Cards/HomeCard.jsx";
import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <section className={styles.heroContainer}>
        <div className={styles.hero}>
          <div className={styles.heroText}>
            <h1>Curated essentials for everyday living.</h1>
            <p className={styles.heroSubText}>
              A lightweight practice mock store built with React & React Router.
              Browse 20 curated mock products fetched via API.
            </p>
          </div>
          <div className={styles.heroBtns}>
            <Button
              type="main"
              text="Explore Products"
              icon={ArrowRight}
              iconPlacement="end"
              clickAction={() => {
                navigate("/shop");
              }}
            />
            <Button
              type="secondary"
              text="View Sorce Repo"
              icon={SquareTerminal}
              clickAction={() => {
                window.location.href =
                  "https://github.com/AbdulRhmanHS/ShoppingCart";
              }}
            />
          </div>
        </div>
      </section>
      <section className={styles.showcase}>
        <div className={styles.showcaseInner}>
          <div className={styles.showcaseHeader}>
            <h2>Essentials Everyday Objects</h2>{" "}
            <Link to="/shop">
              <span>View all 20 products</span>
              <MoveUpRight size={18} />
            </Link>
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
      <section className={styles.finalCTA}>
        <div className={styles.finalCTAInner}>
          <div className={styles.CTAText}>
            <h2>Designed for seamless simulated interactions.</h2>
            <p>
              Experience frictionless page switching, instant cart mutations,
              and clean state recovery across page reloads.
            </p>
          </div>
          <Button
            type="main"
            text="Enter Collection"
            clickAction={() => {
              navigate("/shop");
            }}
          />
        </div>
      </section>
    </>
  );
}

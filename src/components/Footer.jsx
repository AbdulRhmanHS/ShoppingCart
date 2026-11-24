import { Code } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerInner}>
        <span>Crafted for practice by AbdulRhmanHS</span>
        <a href="https://github.com/AbdulRhmanHS/ShoppingCart">
          <Code size={18} />
          View on GitHub
        </a>
      </div>
    </footer>
  );
}

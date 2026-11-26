import { GlobeOff } from "lucide-react";
import styles from "./NetworkError.module.css";

export default function NetworkError() {
  return (
    <div className={styles.outerContainer} data-testid="error">
      <div className={styles.innerContainer}>
        <div className={styles.iconOuter}>
          <div className={styles.iconInner}>
            <GlobeOff size={46} />
          </div>
        </div>
        <div className={styles.text}>
          <h2>Unable to Load Products</h2>
          <p>
            We couldn’t establish a connection to the mock store catalog
            endpoint. This might be due to temporary network disruption, an
            unreachable local mock server, or an endpoint timeout.
          </p>
        </div>
      </div>
    </div>
  );
}

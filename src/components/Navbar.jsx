import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <span>f</span>
        </div>
        <span className={styles.brandName}></span>
      </div>

      <div className={styles.navLinks}>
        <a href="/" className={`${styles.navLink} ${styles.active}`}>
          Financials
        </a>
      </div>

      <div className={styles.navRight}>
        <div className={styles.avatar}>AV</div>
      </div>
    </nav>
  );
}

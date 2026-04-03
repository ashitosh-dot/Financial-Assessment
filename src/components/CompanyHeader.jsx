import React from "react";
import PropTypes from "prop-types";
import styles from "./CompanyHeader.module.css";

export default function CompanyHeader({
  name,
  filing,
  standard,
  onAddYear,
  hasLatest,
  nextYearLabel,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.left}>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>✓</span>
        </div>
        <div className={styles.info}>
          <h1 className={styles.companyName}>{name}</h1>
          <div className={styles.meta}>
            <span className={styles.metaTag}>{filing}</span>
            <span className={styles.metaDot}>·</span>
            <span className={styles.metaTag}>{standard}</span>
            <span className={styles.metaDot}>·</span>
            <span className={styles.metaTag}>Standalone</span>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <button
          className={styles.addBtn}
          onClick={onAddYear}
          disabled={hasLatest}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path
              d="M7.5 1v13M1 7.5h13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Add Next Year Financials ({nextYearLabel})
        </button>
      </div>
    </div>
  );
}

CompanyHeader.propTypes = {
  name: PropTypes.string.isRequired,
  filing: PropTypes.string.isRequired,
  standard: PropTypes.string.isRequired,
  onAddYear: PropTypes.func.isRequired,
  hasLatest: PropTypes.bool.isRequired,
  nextYearLabel: PropTypes.string.isRequired,
};

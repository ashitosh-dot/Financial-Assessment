import React from "react";
import PropTypes from "prop-types";
import styles from "./FormField.module.css";

export default function FormField({ label, fieldKey, value, error, onChange }) {
  return (
    <div className={styles.group}>
      <label className={styles.label} htmlFor={fieldKey}>
        {label}
      </label>
      <div className={styles.inputWrapper}>
        <span className={styles.currencyPrefix}>₹</span>
        <input
          id={fieldKey}
          className={`${styles.input} ${error ? styles.inputError : ""}`}
          type="number"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(fieldKey, e.target.value)}
          placeholder="0.00"
        />
      </div>
      {error && <p className={styles.errorMsg}>{error}</p>}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  fieldKey: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

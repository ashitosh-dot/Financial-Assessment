import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { FORM_SECTIONS } from "../data/financials";
import FormField from "./FormField";
import styles from "./AddYearModal.module.css";

export default function AddYearModal({
  show,
  form,
  errors,
  nextYear,
  nextYearLabel,
  onClose,
  onChange,
  onSubmit,
}) {
  // Close on Escape
  useEffect(() => {
    if (!show) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    globalThis.addEventListener("keydown", handler);
    return () => globalThis.removeEventListener("keydown", handler);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className={styles.overlay}>
      <dialog className={styles.modal} aria-labelledby="modal-title" open>
        {/* Modal Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>F</div>
            <div>
              <h2 id="modal-title" className={styles.title}>
                Add Latest Year Financials
              </h2>
              <p className={styles.subtitle}>
                Financial Year ending <strong>{nextYearLabel}</strong>
              </p>
            </div>
          </div>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 2l12 12M14 2L2 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className={styles.body}>
          {FORM_SECTIONS.map((section) => (
            <div key={section.title} className={styles.section}>
              <div className={styles.sectionTitle}>
                <span className={styles.sectionDot} />
                {section.title}
              </div>
              <div className={styles.fieldsGrid}>
                {section.fields.map(({ key, label }) => (
                  <FormField
                    key={key}
                    fieldKey={key}
                    label={label}
                    value={form[key]}
                    error={errors[key]}
                    onChange={onChange}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className={styles.footer}>
          <p className={styles.note}>
            <span>ℹ️</span> All amounts in Indian Rupees (₹). Total Assets will
            be auto-calculated.
          </p>
          <div className={styles.footerActions}>
            <button className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button className={styles.submitBtn} onClick={onSubmit}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7l4 4 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Add {nextYearLabel.split(" ")[2]} Column
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

AddYearModal.propTypes = {
  show: PropTypes.bool.isRequired,
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  nextYear: PropTypes.string.isRequired,
  nextYearLabel: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

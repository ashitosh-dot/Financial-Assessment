import React from "react";
import CompanyHeader from "../components/CompanyHeader";
import FinancialTable from "../components/FinancialTable";
import AddYearModal from "../components/AddYearModal";
import { useFinancials } from "../hooks/useFinancials";
import styles from "./FinancialsPage.module.css";

export default function FinancialsPage() {
  const {
    years,
    showModal,
    form,
    errors,
    hasLatest,
    nextYear,
    openModal,
    closeModal,
    updateField,
    submitForm,
  } = useFinancials();

  const nextYearLabel = `31 MAR ${nextYear.slice(0, 4)}`;

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <span>Companies</span>
        <span className={styles.sep}>›</span>
        <span>Fleming Laboratories Limited</span>
        <span className={styles.sep}>›</span>
        <span className={styles.current}>Financials</span>
      </div>

      {/* Card */}
      <div className={styles.card}>
        <CompanyHeader
          name="FLEMING LABORATORIES LIMITED"
          filing="XBRL"
          standard="Schedule III"
          hasLatest={hasLatest}
          nextYearLabel={nextYearLabel}
          onAddYear={openModal}
        />

        <div className={styles.tableSection}>
          <div className={styles.tableMeta}>
            <span className={styles.metaLabel}>Balance Sheet — Assets</span>
            <span className={styles.metaInfo}>
              All figures in ₹ · Standalone
            </span>
          </div>
          <FinancialTable
            years={years}
            latestYear={years[years.length - 1]?.year}
          />
        </div>
      </div>

      <AddYearModal
        show={showModal}
        form={form}
        errors={errors}
        nextYear={nextYear}
        nextYearLabel={nextYearLabel}
        onClose={closeModal}
        onChange={updateField}
        onSubmit={submitForm}
      />
    </div>
  );
}

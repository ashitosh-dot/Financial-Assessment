import React from "react";
import PropTypes from "prop-types";
import { ASSET_ROWS } from "../data/financials";
import { getCellValue, formatINR } from "../utils/formatters";
import styles from "./FinancialTable.module.css";

function HeaderCell({ year, label, isNew }) {
  return (
    <th className={`${styles.th} ${isNew ? styles.newColTh : ""}`}>
      <div className={styles.thInner}>
        <span className={styles.fileIcon}>📄</span>
        <span>{label}</span>
        {isNew && <span className={styles.newBadge}>NEW</span>}
      </div>
    </th>
  );
}

HeaderCell.propTypes = {
  year: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  isNew: PropTypes.bool.isRequired,
};

function DataRow({ row, years, latestYear }) {
  const isLatestYear = (year) => latestYear && year === latestYear;

  if (row.type === "section") {
    return (
      <tr className={styles.sectionRow}>
        <td className={`${styles.td} ${styles.particularsCol}`}>{row.label}</td>
        {years.map((y) => (
          <td
            key={y.year}
            className={`${styles.td} ${isLatestYear(y.year) ? styles.newCol : ""}`}
          />
        ))}
      </tr>
    );
  }

  if (row.type === "subtotal") {
    return (
      <tr className={styles.subtotalRow}>
        <td className={`${styles.td} ${styles.particularsCol}`}>{row.label}</td>
        {years.map((y) => (
          <td
            key={y.year}
            className={`${styles.td} ${styles.numCell} ${isLatestYear(y.year) ? styles.newCol : ""}`}
          >
            {formatINR(getCellValue(y.assets, row.key))}
          </td>
        ))}
      </tr>
    );
  }

  if (row.type === "grandtotal") {
    return (
      <tr className={styles.grandTotalRow}>
        <td className={`${styles.td} ${styles.particularsCol}`}>{row.label}</td>
        {years.map((y) => (
          <td
            key={y.year}
            className={`${styles.td} ${styles.numCell} ${isLatestYear(y.year) ? styles.newColGrand : ""}`}
          >
            {formatINR(getCellValue(y.assets, row.key))}
          </td>
        ))}
      </tr>
    );
  }

  // regular data row
  return (
    <tr className={styles.dataRow}>
      <td
        className={`${styles.td} ${styles.particularsCol} ${row.indent ? styles.indent : ""}`}
      >
        {row.label}
      </td>
      {years.map((y) => (
        <td
          key={y.year}
          className={`${styles.td} ${styles.numCell} ${isLatestYear(y.year) ? styles.newCol : ""}`}
        >
          {formatINR(getCellValue(y.assets, row.key))}
        </td>
      ))}
    </tr>
  );
}

DataRow.propTypes = {
  row: PropTypes.object.isRequired,
  years: PropTypes.array.isRequired,
  latestYear: PropTypes.string,
};

export default function FinancialTable({ years, latestYear }) {
  const isLatestYear = (year) => latestYear && year === latestYear;

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <colgroup>
          <col style={{ minWidth: 260 }} />
          {years.map((y) => (
            <col key={y.year} style={{ minWidth: 160 }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th
              className={`${styles.th} ${styles.particularsCol} ${styles.particularsTh}`}
            >
              Particulars
            </th>
            {years.map((y) => (
              <HeaderCell
                key={y.year}
                year={y.year}
                label={y.label}
                isNew={isLatestYear(y.year)}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Assets group label */}
          <tr className={styles.groupHeaderRow}>
            <td colSpan={years.length + 1} className={styles.td}>
              Assets
            </td>
          </tr>

          {ASSET_ROWS.map((row) => (
            <DataRow
              key={row.key}
              row={row}
              years={years}
              latestYear={latestYear}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

FinancialTable.propTypes = {
  years: PropTypes.array.isRequired,
  latestYear: PropTypes.string,
};

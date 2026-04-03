import { useState, useEffect } from "react";
import { FINANCIAL_DATA, FORM_SECTIONS } from "../data/financials";
import {
  validateForm,
  buildEmptyForm,
  getCellValue,
} from "../utils/formatters";

export function useFinancials() {
 
  const [years, setYears] = useState(() => {
    try {
      const stored = localStorage.getItem("financialYears");
      if (stored) {
        const parsed = JSON.parse(stored);
       
        const staticYears = new Set(FINANCIAL_DATA.map((y) => y.year));
        const merged = [
          ...FINANCIAL_DATA,
          ...parsed.filter((y) => !staticYears.has(y.year)),
        ];
        return merged.sort((a, b) => new Date(a.year) - new Date(b.year));
      }
    } catch (e) {
      console.warn("Could not load saved years:", e);
    }
    return FINANCIAL_DATA;
  });

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(buildEmptyForm(FORM_SECTIONS));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  
  useEffect(() => {
    try {
      localStorage.setItem("financialYears", JSON.stringify(years));
    } catch (e) {
      console.warn("Could not save years:", e);
    }
  }, [years]);

  
  const getNextYear = () => {
    if (years.length === 0) return "2025-03-31";
    const latest = years[years.length - 1].year;
    const yearNum = Number.parseInt(latest.split("-")[0]);
    return `${yearNum + 1}-03-31`;
  };

  const nextYear = getNextYear();
  const hasLatest = years.some((y) => y.year === nextYear);

  function openModal() {
    
    setForm(buildEmptyForm(FORM_SECTIONS));
    setErrors({});
    setSubmitted(false);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setErrors({});
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function submitForm() {
    const errs = validateForm(form, FORM_SECTIONS);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return false;
    }

    const assets = {};
    FORM_SECTIONS.forEach(({ fields }) =>
      fields.forEach(({ key }) => {
        assets[key] = Number(form[key]) || 0; 
      }),
    );

    assets._total = getCellValue(assets, "total_assets");

    const newYearData = {
      year: nextYear,
      label: `31 MAR ${nextYear.split("-")[0]}`,
      assets,
    };

    setYears((prev) => {
      if (prev.some((y) => y.year === nextYear)) {
        return prev; 
      }
      return [...prev, newYearData].sort(
        (a, b) => new Date(a.year) - new Date(b.year),
      );
    });
    setSubmitted(true);
    setShowModal(false);
    return true;
  }

  return {
    years,
    showModal,
    form,
    errors,
    submitted,
    nextYear,
    hasLatest,
    openModal,
    closeModal,
    updateField,
    submitForm,
  };
}

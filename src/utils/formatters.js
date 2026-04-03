/**
 * Format a number in Indian number system with 2 decimal places
 */
export function formatINR(val) {
  if (val === null || val === undefined) return "0.00";
  return Number(val).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Compute a derived cell value for a given row key from a year's asset data
 */
export function getCellValue(assets, key) {
  const a = assets;
  switch (key) {
    case "tangible_assets":              return a.tangible_assets ?? 0;
    case "intangible_assets":            return a.intangible_assets ?? 0;
    case "total_nfa":                    return (a.tangible_assets ?? 0) + (a.intangible_assets ?? 0);
    case "capital_wip":                  return a.capital_wip ?? 0;
    case "noncurrent_investments":       return a.noncurrent_investments ?? 0;
    case "deferred_tax_assets_net":      return a.deferred_tax_assets_net ?? 0;
    case "long_term_loans_and_advances": return a.long_term_loans_and_advances ?? 0;
    case "other_noncurrent_assets":      return a.other_noncurrent_assets ?? 0;
    case "total_onca":
      return (a.noncurrent_investments ?? 0)
        + (a.deferred_tax_assets_net ?? 0)
        + (a.long_term_loans_and_advances ?? 0)
        + (a.other_noncurrent_assets ?? 0);
    case "current_investments":          return a.current_investments ?? 0;
    case "inventories":                  return a.inventories ?? 0;
    case "trade_receivables":            return a.trade_receivables ?? 0;
    case "cash_and_bank_balances":       return a.cash_and_bank_balances ?? 0;
    case "short_term_loans_and_advances":return a.short_term_loans_and_advances ?? 0;
    case "other_current_assets":         return a.other_current_assets ?? 0;
    case "total_ca":
      return (a.current_investments ?? 0)
        + (a.inventories ?? 0)
        + (a.trade_receivables ?? 0)
        + (a.cash_and_bank_balances ?? 0)
        + (a.short_term_loans_and_advances ?? 0)
        + (a.other_current_assets ?? 0);
    case "total_assets":
      return (a.tangible_assets ?? 0)
        + (a.intangible_assets ?? 0)
        + (a.capital_wip ?? 0)
        + (a.noncurrent_investments ?? 0)
        + (a.deferred_tax_assets_net ?? 0)
        + (a.long_term_loans_and_advances ?? 0)
        + (a.other_noncurrent_assets ?? 0)
        + (a.current_investments ?? 0)
        + (a.inventories ?? 0)
        + (a.trade_receivables ?? 0)
        + (a.cash_and_bank_balances ?? 0)
        + (a.short_term_loans_and_advances ?? 0)
        + (a.other_current_assets ?? 0);
    default:
      return null;
  }
}

/**
 * Build an empty form state object
 */
export function buildEmptyForm(formSections) {
  const state = {};
  formSections.forEach(({ fields }) =>
    fields.forEach(({ key }) => { state[key] = ""; })
  );
  return state;
}

/**
 * Validate the form — returns error map
 */
export function validateForm(form, formSections) {
  const errors = {};
  formSections.forEach(({ fields }) =>
    fields.forEach(({ key }) => {
      const v = form[key];
      if (v === "" || v === null || v === undefined) {
        errors[key] = "This field is required";
      } else if (isNaN(Number(v)) || Number(v) < 0) {
        errors[key] = "Enter a valid positive number";
      }
    })
  );
  return errors;
}

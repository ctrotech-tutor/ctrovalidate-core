import { RuleLogic } from '../types';

// Plain decimal notation, with an optional exponent part.
// Rejects exotic numeric strings: hex (0x10), binary, underscores (1_000),
// and Infinity/NaN spellings. Exponent strings like "1e999" are parsed and
// then rejected by the isFinite check (they overflow to Infinity).
const numericRegex = /^[-+]?\d+(\.\d+)?([eE][-+]?\d+)?$/;

/**
 * Checks if a value is a finite numeric value.
 * Accepts numbers and numeric strings; rejects non-finite values such as
 * Infinity, NaN, overflowed exponents, and non-decimal notations.
 */
export const numeric: RuleLogic = (value) => {
  if (value === null || value === undefined || value === '') return true;
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }
  const str = String(value);
  if (!numericRegex.test(str)) return false;
  return Number.isFinite(Number(str));
};

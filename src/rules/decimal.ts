import { RuleLogic } from '../types';

// Optional sign, then digits with optional fraction: accepts "5", "5.5",
// ".5" and "5." forms (at least one digit either side of the point).
const decimalRegex = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;

/**
 * Checks if a value is a valid decimal number.
 * Accepts leading-dot (".5") and trailing-dot ("5.") forms.
 */
export const decimal: RuleLogic = (value) => {
  if (value === null || value === undefined || value === '') return true;
  return decimalRegex.test(String(value));
};

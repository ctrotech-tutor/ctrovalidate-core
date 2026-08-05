import { RuleLogic } from '../types';

// At least 8 chars, 1 uppercase, 1 lowercase, 1 number, and 1 symbol from a
// broad common set (includes `-`, `_`, `+`, `.`, `=`, `@`, `#` and friends).
const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]{8,}$/;

/**
 * Checks if a value is a "strong" password.
 * (At least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 symbol)
 */
export const strongPassword: RuleLogic = (value) => {
  if (value === null || value === undefined || value === '') return true;
  return strongPasswordRegex.test(String(value));
};

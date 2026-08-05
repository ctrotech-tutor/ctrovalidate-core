import { RuleLogic } from '../types';

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checks if a value is a valid email address.
 * Rejects domains with double dots ("a@b..com") or a leading/trailing dot
 * ("a@.com", "a@b.com.").
 */
export const email: RuleLogic = (value) => {
  if (value === null || value === undefined || value === '') return true;
  const str = String(value);
  if (!emailShape.test(str)) return false;

  const domain = str.slice(str.indexOf('@') + 1);
  if (domain.startsWith('.') || domain.endsWith('.')) return false;
  return !domain.includes('..');
};

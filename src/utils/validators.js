// utils/validators.js

/**
 * Validates a UK mobile number in either 078... or +4478... format.
 * @param {string} input - The user input mobile number
 * @returns {boolean} true if valid, false if not
 */
export const isValidUKMobile = (input) => {
  const cleaned = input.replace(/\s/g, "");
  const pattern = /^(?:0|\+44)[0-9]{10}$/;
  return pattern.test(cleaned);
};
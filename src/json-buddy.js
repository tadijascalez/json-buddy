/**
 * JSON Buddy core utilities.
 * These functions use native JSON APIs and never send data over a network.
 */

/** Parse JSON and return a structured result instead of throwing. */
export function validateJSON(input) {
  try {
    const value = JSON.parse(String(input));
    return { valid: true, value, error: null };
  } catch (error) {
    return { valid: false, value: null, error: error.message };
  }
}

/** Format JSON using 2 spaces by default. */
export function formatJSON(input, indentation = 2) {
  const parsed = JSON.parse(String(input));
  return JSON.stringify(parsed, null, indentation);
}

/** Remove unnecessary whitespace from valid JSON. */
export function minifyJSON(input) {
  return JSON.stringify(JSON.parse(String(input)));
}

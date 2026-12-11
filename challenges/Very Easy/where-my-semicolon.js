/**
 * Your tiny text checker looks for a final semicolon. Create hasSemicolon to return true if line ends with ";", or false if it does not. This is a string check, not a check that the code is valid.

Examples
hasSemicolon("let score = 7;") // true

hasSemicolon("let score = 7") // false

hasSemicolon("x; ") // false
 */
function hasSemicolon(line) {
  if (typeof line !== 'string') {
    throw new Error('Line should be a string');
  }
  return line.endsWith(';') ? true : false;
}

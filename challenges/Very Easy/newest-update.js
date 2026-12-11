/**
 * Two updates are written as [timestamp, value]. A larger timestamp means a newer update. Create newerValue to return the newer update's value, not its timestamp. If the timestamps match, return the first update's value.

Examples
newerValue([10,"ready"], [12,"busy"]) // "busy"

newerValue([20,"online"], [15,"offline"]) // "online"

newerValue([5,"first"], [5,"second"]) // "first"
 */
function newerValue(first, second) {
  if (!Array.isArray(first) || !Array.isArray(second)) {
    throw new Error('first and second parameters should be arrays');
  }
  if (first.length !== 2 || second.length !== 2) {
    throw new Error('the timestap and value should be present in each array');
  }
  if (typeof first[0] !== 'number' || typeof second[0] !== 'number') {
    throw new Error('timestamp should be a number');
  }
  if (typeof first[1] !== 'string' || typeof second[1] !== 'string') {
    throw new Error('value should be a string');
  }
  return first[0] >= second[0] ? first[1] : second[1];
}

// Return the smallest reading in readings.
function lowestReading(readings) {
  if (!Array.isArray(readings)) {
    throw new Error('It should be an array');
  }
  if (readings.length === 0) {
    throw new Error('The erray should NOT be empty');
  }
  if (readings.length === 1) {
    return readings[0];
  }
  let lowest = readings[0];
  for (let i = 1; i < readings.length; i++) {
    if (readings[i] < lowest) lowest = readings[i];
  }
  return lowest;
}

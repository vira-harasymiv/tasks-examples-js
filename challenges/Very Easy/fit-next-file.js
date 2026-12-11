/**
 * A drive has capacity megabytes of space, and used megabytes are already taken. Create fileFits to return true if a file of size megabytes will fit. Otherwise, return false. Filling the drive exactly is allowed.

Examples
fileFits(100, 70, 20) // true

fileFits(100, 70, 31) // false

fileFits(100, 70, 30) // true
 */
function fileFits(capacity, used, size) {
  return capacity - used >= size ? true : false;
}

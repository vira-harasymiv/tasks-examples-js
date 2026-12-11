// In rows, each seat is marked 1 when occupied and 0 when empty. Create occupiedByRow to return how many seats are occupied in each row. Keep the rows in their original order.

// function occupiedByRow(rows) {
//   if (!Array.isArray(rows)) {
//     throw new Error('Here should be array');
//   }
//   return rows.map((row) => {
//     let count = 0;
//     for (let i = 0; i < row.length; i++) {
//       if (row[i] === 1) count++;
//     }
//     return count;
//   });
// }
function occupiedByRow(rows) {
  if (!Array.isArray(rows)) {
    throw new Error('Here should be array');
  }
  return rows.map((row) => row.reduce((a, b) => a + b, 0));
}

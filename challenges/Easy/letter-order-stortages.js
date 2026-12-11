/**
 * Find which letter tiles are missing from an order.

Each character in stock is one available tile. Each character in order requests one tile; a tile can satisfy only one request. Return an array of [letter, missingCount] pairs for letters with a shortage, ordered by their first appearance in order. Include each missing letter once. Surplus tiles do not appear in the result. An empty or fully supplied order returns [].

Examples
letterShortages("aabc", "abbccc") // [["b", 1], ["c", 2]]
letterShortages("zz", "bba") // [["b", 2], ["a", 1]]
letterShortages("abc", "cab") // []
 */
function letterShortages(stock, order) {
  let availableInStock = new Map();
  for (const item of stock) {
    availableInStock.set(item, (availableInStock.get(item) || 0) + 1);
  }

  let required = new Map();
  for (const item of order) {
    required.set(item, (required.get(item) || 0) + 1);
  }

  let result = [];
  for ([item, quantity] of required) {
    let missingQuantity = quantity - (availableInStock.get(item) || 0);
    if (missingQuantity > 0) {
      result.push([item, missingQuantity]);
    }
  }
  return result;
}

// function letterShortages(stock, order) {
//     const stockCount = {};
//     const orderCount = {};

//     for (const letter of stock) {
//         stockCount[letter] = (stockCount[letter] || 0) + 1;
//     }

//     for (const letter of order) {
//         orderCount[letter] = (orderCount[letter] || 0) + 1;
//     }

//     const result = [];

//     for (const letter of order) {
//         if (
//             orderCount[letter] > 0 &&
//             (stockCount[letter] || 0) < orderCount[letter]
//         ) {
//             result.push([
//                 letter,
//                 orderCount[letter] - (stockCount[letter] || 0)
//             ]);

//             orderCount[letter] = 0;
//         }
//     }

//     return result;
// }

/**
 * An account starts with starting credits. Positive changes add credits; negative changes spend them. Create balancesAfterChanges to apply changes in order and return the balance after each change. Do not include the starting balance as a separate entry.

Examples
balancesAfterChanges(10, [5,-3,2]) // [15,12,14]

balancesAfterChanges(2, [-5,4]) // [-3,1]

balancesAfterChanges(10, []) // []
 */
function balancesAfterChanges(starting, changes) {
  let balance = starting;
  return changes.map((change) => {
    balance += change;
    return balance;
  });
}

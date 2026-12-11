let a1 = 0.1;
let b1 = 0.2;
console.log(a1 + b1); // 0.30000000000000004

let a2 = '0.1';
let b2 = '0.2';
console.log(a2 + b2); // 0.10.2

let a3 = 0.1;
let b3 = 0.2;
console.log((a3 + b3).toFixed(1)); // 0.3

let a4 = '0.1';
let b4 = '0.2';
console.log((parseFloat(a4) + parseFloat(b4)).toFixed(1)); // 0.3

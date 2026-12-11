console.log(a); // undefined
var a = 1;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 2;

foo(); // 'hi' - function declaration is fully hoisted
function foo() {
  console.log('hi');
}

bar(); // TypeError: bar is not a function (var is undefined)
var bar = function () {};

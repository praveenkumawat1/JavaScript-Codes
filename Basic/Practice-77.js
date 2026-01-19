// Generate Fibonacci series till 1000.
let a = 0;
let b = 1;
while (a <= 1000) {
  console.log(a);
  let c = a + b;
  a = b;
  b = c;
}

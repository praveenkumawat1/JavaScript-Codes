let a = 10;
let b = 20;

let op = "+";
switch (op) {
  case "+":
    console.log("the sum of a and b is ", a + b);
    break;
  case "-":
    console.log("the subtraction of a and b is ", a - b);
    break;
  case "/":
    console.log("the division of a and b is ", a / b);
    break;
  case "*":
    console.log("the multiplication of a and b is ", a * b);
    break;
  default:
    console.log("invalid operator");
    break;
}

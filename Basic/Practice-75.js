// Check if number is strong number.
let num = 145;
let sum = 0;
let temp = num;
while (temp > 0) {
  let rem = temp % 10;
  let fact = 1;
  for (let i = 1; i <= rem; i++) {
    fact *= i;
  }
  sum += fact;
  temp = Math.floor(temp / 10);
}
if (sum == num) {
  console.log("Strong Number");
} else {
  console.log("Not a Strong Number");
}

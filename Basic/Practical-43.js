// Calculate sum of odd numbers from 1 to 15
let sum = 0;
for (let i = 1; i <= 15; i++) {
  if (i % 2 == 1) {
    sum += i;
  }
}
console.log(sum);

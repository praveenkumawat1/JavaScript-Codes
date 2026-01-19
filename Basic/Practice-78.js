// Find all Armstrong numbers between 100–999.
for (let i = 100; i <= 999; i++) {
  let sum = 0;
  let temp = i;
  while (temp > 0) {
    let rem = temp % 10;
    sum += rem ** 3;
    temp = parseInt(temp / 10);
  }
  if (sum == i) {
    console.log(i);
  }
}

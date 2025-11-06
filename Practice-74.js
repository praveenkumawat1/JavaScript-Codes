// Pascal’s Triangle
let n = 5;
for (let i = 0; i < n; i++) {
  let num = 1;
  for (let space = 1; space <= n - i; space++) {
    process.stdout.write(" ");
  }
  for (let j = 0; j <= i; j++) {
    process.stdout.write(num + " ");
    num = (num * (i - j)) / (j + 1);
  }
  console.log();
}

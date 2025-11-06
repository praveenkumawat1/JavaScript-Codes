// Number Triangle (1, 22, 333, …)

for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= i; j++) {
    process.stdout.write(i.toString());
  }
  console.log();
}

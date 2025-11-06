// Hollow Square Pattern
let size = 5;
for (let i = 1; i <= size; i++) {
  for (let j = 1; j <= size; j++) {
    if (i === 1 || i === size || j === 1 || j === size) {
      process.stdout.write("* ");
    } else {
      process.stdout.write("  ");
    }
  }
  console.log();
}

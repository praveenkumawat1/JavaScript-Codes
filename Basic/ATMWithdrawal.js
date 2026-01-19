let CardVaild = true;
let balance = 10000;
let withdrawal = 50000;

if (CardVaild) {
  if (balance >= withdrawal) {
    console.log("Withdrawal successful");
  } else {
    console.log("Insufficient balance");
  }
} else {
  console.log("Invalid Card");
}

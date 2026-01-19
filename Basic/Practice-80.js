// 1️ ATM Simulation
let balance = 5000;
while (balance >= 1000) {
  balance -= 1000;
  console.log(`Withdrawn 1000 | Remaining balance: ${balance}`);
  if (balance < 1000) {
    console.log("Insufficient balance, stopping transaction!");
    break;
  }
}

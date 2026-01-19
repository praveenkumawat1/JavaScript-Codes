// Shopping Cart
let prices = [100, 200, 0, 150, 300, 0, 100, 250, 0, 200];
let total = 0;
for (let price of prices) {
  if (price === 0) continue;
  total += price;
  console.log(`Item added: ${price}, Total: ${total}`);
  if (total > 1000) {
    console.log("Budget limit reached 🛑");
    break;
  }
}

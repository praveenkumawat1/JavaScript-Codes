// Calculate total price of items in cart: [100, 200, 50, 75]
let cart = [100, 200, 50, 75];
let total = 0;
for (let i = 0; i < cart.length; i++) {
  total += cart[i];
}
console.log(total);

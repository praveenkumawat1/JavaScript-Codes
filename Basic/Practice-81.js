// Login Attempts
let correctPassword = "1234";
let attempts = 0;
while (attempts < 3) {
  let userInput = "123"; // fake input, change manually to test
  if (userInput === correctPassword) {
    console.log("Access Granted ✅");
    break;
  } else {
    console.log("Wrong password ❌");
  }
  attempts++;
  if (attempts === 3) console.log("Account Locked 🔒");
}

// Output
// Wrong password ❌
// Wrong password ❌
// Wrong password ❌
// Account Locked 🔒

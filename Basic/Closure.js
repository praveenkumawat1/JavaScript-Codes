function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log("Count:", count);
  }

  inner(); // returning function
}

const counter = outer(); // outer executes only once

counter(); // Count: 1
counter(); // Count: 2
counter(); // Count: 3

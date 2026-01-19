function greet(name = "Guest") {
  console.log(`Hello, ${name}!`);
}

greet("Praveen"); // Output: Hello, Praveen!
greet(); // Output: Hello, Guest!

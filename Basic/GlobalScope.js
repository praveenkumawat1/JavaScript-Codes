let name = "Praveen"; // global variable

function greet() {
  console.log("Hello " + name); // Access inside function
}

greet();
console.log(name); // Access outside also

let city = "Jaipur";

function outer() {
  let name = "Praveen";

  function inner() {
    let hobby = "Coding";
    console.log(name); // outer scope
    console.log(city); // global scope
  }

  inner();
}

outer();

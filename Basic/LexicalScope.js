function outer() {
  let username = "Praveen";

  function inner() {
    console.log("hello " + username);
  }
  inner();
}
outer();

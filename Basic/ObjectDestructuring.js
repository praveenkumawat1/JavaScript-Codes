const user = { name: "Praveen", age: 21, city: "Ahmedabad" };

// const name = user.name;
// const age = user.age;
// const city = user.city;

// console.log(name, age, city);

// With destructuring 👇
let { name, age, city } = user;
console.log(name, age, city);

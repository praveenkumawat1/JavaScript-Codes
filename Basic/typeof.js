console.log(typeof "Praveen"); // "string"
console.log(typeof 123); // "number"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // ❌ "object" (old JS bug)
console.log(typeof Symbol("id")); // "symbol"
console.log(typeof 123n); // "bigint"

console.log(typeof {}); // "object"
console.log(typeof []); // "object"
console.log(typeof function () {}); // "function"

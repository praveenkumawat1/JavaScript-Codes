// Count number of words in a sentence.
let str = "Hello World";
let count = 0;
for (let i = 0; i < str.length; i++) {
  if (str[i] == " ") {
    count++;
  }
}
console.log(count + 1);

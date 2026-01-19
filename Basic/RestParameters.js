function addNumbers(...nums) {
  let sum = 0;
  for (let n of nums) {
    sum += n;
  }
  console.log(sum);
}

addNumbers(10, 20, 30); // 60
addNumbers(1, 2, 3, 4, 5); // 15
addNumbers(1, 2, 3, 4, 5, 6, 7, 8, 9, 10); // 55

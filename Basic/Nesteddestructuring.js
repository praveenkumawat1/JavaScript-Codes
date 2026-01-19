const student = {
  name: "Aarav",
  marks: { math: 95, science: 88 },
};

const {
  marks: { math, science },
} = student;
console.log(math, science); // 95 88

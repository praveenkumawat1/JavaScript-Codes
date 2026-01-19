//  Quiz Game Simulation
for (let i = 1; i <= 5; i++) {
  let answer = "skip"; // test manually: "skip", "exit", etc.
  if (answer === "exit") {
    console.log("Game Ended 🛑");
    break;
  }
  if (answer === "skip") {
    console.log(`Question ${i} skipped!`);
    continue;
  }
  console.log(`Question ${i} answered!`);
}

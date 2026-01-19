let month = "January";
switch (month) {
  case "January" ||
    "March" ||
    "May" ||
    "July" ||
    "August" ||
    "October" ||
    "December":
    console.log("31 days");
    break;
  case "February":
    console.log("28 days");
    break;
  case "April" || "June" || "September" || "November":
    console.log("30 days");
    break;
  default:
    console.log("Invalid month");
    break;
}

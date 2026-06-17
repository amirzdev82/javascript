const userName = "Amir";
switch (userName) {
  case "Amir":
    console.log("Hello, Amir");
    break;

  case "Jane":
    console.log("Hello, Jane");
    break;

  default:
    console.log("Hello");
}

let userQuestion = "What's a Magic Eight Ball";
console.log("What's a Magic Eight Ball");

let randomNumber = Math.floor(Math.random() * 8);
console.log(randomNumber);

let eightBall = randomNumber;

switch (eightBall) {
  case 7:
    console.log("It is certain");
    break;
  case 6:
    console.log("It is decidedly so");
    break;
  case 5:
    console.log("Reply hazy try again");
    break;
  case 4:
    console.log("Cannot predict now");
    break;
  case 3:
    console.log("Do not count on it");
    break;
  case 2:
    console.log("My sources say no");
    break;
  case 1:
    console.log("Outlook not so good");
    break;
  default:
    console.log("Signs point to yes");
}

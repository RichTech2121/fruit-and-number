// Constant Base Number
const BASE_NUMBER = 10;

function analyzeNumber() {
  const name = document.getElementById("userName").value;
  const num = parseFloat(document.getElementById("userNumber").value);
  let results = "";

  if (isNaN(num)) {
    results = "Please enter a valid number!";
  } else {
    // Arithmetic
    const sum = BASE_NUMBER + num;
    const diff = BASE_NUMBER - num;
    const product = BASE_NUMBER * num;
    const quotient = num !== 0 ? BASE_NUMBER / num : "Infinity";

    // If statement
    let sign;
    if (num > 0) {
      sign = "positive";
    } else if (num < 0) {
      sign = "negative";
    } else {
      sign = "zero";
    }

    // Ternary operator
    const ternaryCheck = (num >= 0) ? "non-negative" : "negative";

    // Loops
    let forLoop = "";
    for (let i = 1; i <= num; i++) {
      forLoop += i + " ";
    }

    let whileLoop = "";
    let count = 5;
    while (count > 0) {
      whileLoop += count + " ";
      count--;
    }

    results = `
      Hello, ${name}<br>
      Sum: ${sum}<br>
      Difference: ${diff}<br>
      Product: ${product}<br>
      Quotient: ${quotient}<br>
      If Statement: Your number is ${sign}<br>
      Ternary: Your number is ${ternaryCheck}<br>
      For Loop (1 to ${num}): ${forLoop}<br>
      While Loop (5 to 1): ${whileLoop}<br>
    `;
  }

  document.getElementById("numberResults").innerHTML = results;
}

function convertSentence() {
  const sentence = document.getElementById("userSentence").value;
  const upper = sentence.toUpperCase();
  const lower = sentence.toLowerCase();

  document.getElementById("sentenceResults").innerHTML = `
    Uppercase: ${upper}<br>
    Lowercase: ${lower}
  `;
}

function displayFruits() {
  const fruits = [
    document.getElementById("fruit1").value,
    document.getElementById("fruit2").value,
    document.getElementById("fruit3").value
  ];

  document.getElementById("fruitResults").innerHTML = `
    Your favorite fruits: ${fruits.join(", ")}
  `;
}

function greet() {
  const name = document.getElementById("userName").value;
  document.getElementById("greetMessage").innerHTML = `Hello, ${name || "Guest"}!`;
}

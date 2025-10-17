var expression = "";
var display = document.getElementById("display");

function appendNumber(num) {
  expression += num;
  updateDisplay(expression);
}

function appendOperator(op) {
  if (expression === "") return;
  var lastChar = expression.slice(-1);
  if ("+-*/".includes(lastChar)) {
    // Replace the last operator if the user presses another
    expression = expression.slice(0, -1) + op;
  } else {
    expression += op;
  }
  updateDisplay(expression);
}

function appendDecimal() {
  // prevent multiple decimals in one number
  var parts = expression.split(/[\+\-\*\/]/);
  var currentNum = parts[parts.length - 1];
  if (!currentNum.includes(".")) {
    expression += ".";
    updateDisplay(expression);
  }
}

function clearDisplay() {
  expression = "";
  updateDisplay("0");
}

function calculate() {
  if (expression === "") return;
  try {
    var result = eval(expression);
    updateDisplay(result);
    expression = result.toString();
  } catch {
    updateDisplay("Error");
    expression = "";
  }
}

function percent() {
  if (expression !== "") {
    try {
      var value = eval(expression) / 100;
      expression = value.toString();
      updateDisplay(expression);
    } catch {
      updateDisplay("Error");
      expression = "";
    }
  }
}

function toggleSign() {
  if (expression === "") return;
  try {
    var value = eval(expression) * -1;
    expression = value.toString();
    updateDisplay(expression);
  } catch {
    updateDisplay("Error");
    expression = "";
  }
}

function updateDisplay(value) {
  display.value = value;
}
const display = document.getElementById("result");
const buttons = document.querySelectorAll(".buttons button");

let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetDisplay = false;

function clearCalculator() {
  display.value = "0";
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
  shouldResetDisplay = false;
}


function appendNumber(number) {
  if (display.value === "0" || shouldResetDisplay) {
    resetDisplay();
  }
  if (number === "." && display.value.includes(".")) return;
  display.value += number;
}

function resetDisplay() {
  display.value = "";
  shouldResetDisplay = false;
}

function setOperation(operator) {
  if (currentOperator !== null) evaluate();
  firstOperand = display.value;
  currentOperator = operator;
  shouldResetDisplay = true;
}


function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondOperand = display.value;
  display.value = roundResult(
    operate(currentOperator, firstOperand, secondOperand)
  );
  firstOperand = display.value;
  currentOperator = null;
}


function operate(operator, a, b) {
  a = parseFloat(a);
  b = parseFloat(b);
  if (isNaN(a) || isNaN(b)) return null;

  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Помилка" : a / b;
    default: return null;
  }
}


function roundResult(number) {
  return Math.round(number * 1000) / 1000;
}


buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (!isNaN(value) || value === ".") {
      appendNumber(value);
    }

    if (button.classList.contains("operator")) {
      setOperation(value);
    }

    if (button.classList.contains("equals")) {
      evaluate();
    }

    if (button.classList.contains("clear")) {
      clearCalculator();
    }
  });
});
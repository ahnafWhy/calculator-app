let buttons = "";
buttons = document.querySelectorAll(".button, .button-operation, .button-operationeq");

let display = "";
display = document.querySelector(".input");

display.value = 0;
let firstNumber = "";
let secondNumber = "";
let operator = "";
let lastInput = "";
let hasDecimal = false;
let completeCalc = false;

buttons.forEach(function (button) {
  button.addEventListener("click", function () {

    let value = "";
    value = button.textContent;

    if (value === "AC") {
      clearButton();
    }

    else if (value === "C") {
      clearButton();
    }

    else if (value === "( )") {
      return;
    }

    else if (value === "%") {
      return;
    }

    else if (value === "+" || value === "-" || value === "×" || value === "÷") {

      // 0 (+-*/) Number er condition
      if (firstNumber === "" && (value === "+" || value === "-" || value === "×" || value === "÷")) {

        firstNumber = 0;
        operator = value;
        lastInput = "operator";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      // '5 + 3 -' er condition & calculation
      if (firstNumber !== "" && operator !== "" && secondNumber !== "") {

        let result = calculate();

        firstNumber = result;
        secondNumber = "";
        operator = value;

        display.value = firstNumber;

        lastInput = "operator";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      // operator replace er condition
      if (firstNumber !== "" && operator !== "" && secondNumber === "") {

        operator = value;

        display.value = firstNumber;

        lastInput = "operator";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      // first input k string > number a convert
      if (firstNumber !== "" && operator === "" && lastInput === "number") {

        firstNumber = Number(display.value);
        operator = value;

        display.value = firstNumber;

        lastInput = "operator";
        hasDecimal = false;
        completeCalc = false;
        return;
      }

      // 5 + 5 = kore 10 paisi and erpor arekta operator click korle
      if (completeCalc === true) {

        firstNumber = Number(display.value);
        secondNumber = "";
        operator = value;

        display.value = firstNumber;

        lastInput = "operator";
        hasDecimal = false;
        completeCalc = false;

        return;
      }
    }

    // decimal er condition
    else if (value === ".") {

      calculateDecimal();

      hasDecimal = true;
      lastInput = "number";
      return;
    }

    // equal er conditions
    else if (value === "=") {

      if (
        firstNumber === "" || operator === "" || secondNumber === "") {

        if (
          firstNumber !== "" && operator !== "" && secondNumber === "") {
          display.value = firstNumber;
          completeCalc = true;
        }

        return;
      }

      let result = calculate();

      display.value = result;

      firstNumber = result;
      secondNumber = "";
      operator = "";

      lastInput = "number";
      hasDecimal = false;
      completeCalc = true;

      return;
    }

    else {

      if (lastInput === "operator") {

        display.value = value;
        secondNumber = Number(value);

        lastInput = "number";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      if (completeCalc === true) {

        firstNumber = "";
        secondNumber = "";
        operator = "";

        display.value = value;

        firstNumber = Number(value);

        lastInput = "number";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      if (operator === "") {

        if (display.value === "0") {
          display.value = value;
        }

        else {
          display.value = display.value + value;
        }

        firstNumber = Number(display.value);
      }

      else {
        display.value = display.value + value;
        secondNumber = Number(display.value);
      }

      lastInput = "number";
    }
  });
});

// function for (+ - * /)

function calculate() {
  if (operator === "+") {
    return firstNumber + secondNumber;
  }

  if (operator === "-") {
    return firstNumber - secondNumber;
  }

  if (operator === "×") {
    return firstNumber * secondNumber;
  }

  if (operator === "÷") {
    if (secondNumber === 0) {
      return "Error";
    }
    return firstNumber / secondNumber;
  }
}

// function for decimal number

function calculateDecimal() {
  if (hasDecimal === true) {
    return;
  }

  if (lastInput === "operator") {
    display.value = "0.";
  }

  else if (display.value === "0") {
    display.value = "0.";
  }

  else if (display.value === "-") {
    display.value = "-0.";
  }

  else {
    display.value = display.value + ".";
  }
}

// function for C and AC

function clearButton() {
  display.value = 0;
  firstNumber = "";
  secondNumber = "";
  operator = "";
  lastInput = "";
  hasDecimal = false;
  completeCalc = false;
}
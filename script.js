let buttons = "";
buttons = document.querySelectorAll(".button, .button-operation, .button-operationeq");

let display = "";
display = document.querySelector(".input");

display.value = 0;
let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";
let lastInput = "";
let hasDecimal = false;
let completeCalc = false;

buttons.forEach(function (button) {
  button.addEventListener("click", function () {

    let value = "";
    value = button.textContent;

    if (display.value === "Error") {
      clearButton();
      // return;
    }

    else if (value === "AC") {
      clearButton();
    }

    else if (value === "CE") {

      if (operator !== "") {
        secondNumber = "";
        display.value = 0;
      }

      else {
        firstNumber = "";
        display.value = 0;
      }

      lastInput = "";
      hasDecimal = false;
      completeCalc = false;
    }

    else if (value === "+" || value === "-" || value === "×" || value === "÷") {

      // 0. er por operator dile 0 hishebe first number set hobe
      if (display.value === "0." && operator === "" && lastInput === "number") {

        firstNumber = 0;
        operator = value;
        display.value = firstNumber;

        operatorState();
        return;
      }

      // 0 (+-*/) Number er condition
      else if (firstNumber === "") {

        firstNumber = 0;
        operator = value;
        operatorState();
        return;
      }

      // '5 + 3 -' er condition & calculation
      else if (firstNumber !== "" && operator !== "" && secondNumber !== "") {

        result = calculate();
        firstNumber = result;
        secondNumber = "";
        operator = value;
        displayResult(result);
        operatorState();
        return;
      }

      // operator replace er condition
      else if (firstNumber !== "" && operator !== "" && secondNumber === "") {

        operator = value;
        displayResult(firstNumber);
        operatorState();
        return;
      }

      // first number er  por operator(+-*/)

      else if (firstNumber !== "" && operator === "" && lastInput === "number") {

        secondNumber = "";
        operator = value;
        displayResult(firstNumber);
        operatorState();
        return;
      }
    }

    // decimal er condition
    
    else if (value === ".") {

      if (completeCalc === true) {
        clearButton();
        display.value = "0.";
        hasDecimal = true;
        lastInput = "number";
        return;
      }

      calculateDecimal(); 
      // 5 (+-*/) 0. = er jonno, operator er por . dile second number 0 dhorbo
      // if (operator !== "" && secondNumber === "") {
      //   secondNumber = 0;
      // }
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
          displayResult(firstNumber);
          completeCalc = true;
        }

        return;
      }

      let result = calculate();

      if (result === "Error") {
        clearButton();
        display.value = "Error";
        return;
      }

      displayResult(result);

      firstNumber = result;
      secondNumber = "";
      operator = "";

      lastInput = "number";
      hasDecimal = false;
      completeCalc = true;

      return;
    }

    else {

      if (completeCalc === true) {

        firstNumber = "";
        secondNumber = "";
        operator = "";

        display.value = value;

        firstNumber = Number(display.value);

        lastInput = "number";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      if (display.value === "0") {
        display.value = value;

        if (operator === "") {
          firstNumber = Number(display.value);
        }

        else {
          secondNumber = Number(display.value);
        }

        lastInput = "number";
        return;
      }

      if (lastInput === "operator") {

        display.value = value;
        secondNumber = Number(display.value);

        lastInput = "number";
        hasDecimal = false;
        completeCalc = false;

        return;
      }

      if (operator === "") {

        if (display.value.replace(".", "").length >= 12) {
          return;
        }

        display.value = display.value + value;

        firstNumber = Number(display.value);
      }

      else {

        if (display.value.replace(".", "").length >= 12) {
          return;
        }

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
    return Number((firstNumber + secondNumber).toPrecision(15));
  }

  if (operator === "-") {
    return Number((firstNumber - secondNumber).toPrecision(15));
  }

  if (operator === "×") {
    return Number((firstNumber * secondNumber).toPrecision(15));
  }

  if (operator === "÷") {
    if (secondNumber === 0) {
      return "Error";
    }
    return Number((firstNumber / secondNumber).toPrecision(15));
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

  else {
    display.value = display.value + ".";
  }
}

// function for decimal precision toPrecision use kore

function displayResult(result) {
  if (result === "Error") {
    display.value = "Error";
    return;
  }

  display.value = Number(result.toPrecision(12));
}

// function for AC

function clearButton() {
  display.value = 0;
  firstNumber = "";
  secondNumber = "";
  operator = "";
  lastInput = "";
  hasDecimal = false;
  completeCalc = false;
}

// operator dewar por flag gulo set kora

function operatorState() {
  lastInput = "operator";
  hasDecimal = false;
  completeCalc = false;
}
// Default starting value
const defaultValue = 0;

// Initialize result with default value
let result = defaultValue;

// Array to store operation logs
const logEnteries = [];

//--------------------

// Display the result and operation description
function writeOutput(intialResult, inputValue, operand) {
  // Build a string describing the operation (e.g., "5 + 3")
  const operationDesc = `${intialResult} ${operand} ${inputValue}`;

  // Show current result (requires writeResult function defined elsewhere)
  writeResult(result);

  // Show operation description (requires writeOperation function defined elsewhere)
  writeOperation(operationDesc);
}

//--------------------

// Create and store a log entry for each operation
function creatLogOutput(operationId, preResult, inputValue, finalResult) {
  const logObject = {
    operation: operationId, // Type of operation (ADD, SUBTRACT, etc.)
    preResult: preResult, // Result before the operation
    operand: inputValue, // Value used in the operation
    result: finalResult, // Result after the operation
  };

  // Save log object in the array
  logEnteries.push(logObject);

  // Print logs to console for debugging
  console.log(logEnteries);
}

//--------------------

// Central function to handle all calculations
function calculate(operation) {
  const intialResult = result; // Store current result before operation
  const inputValue = +inputElm.value; // Get input value from input element

  // Validate operation type and input value
  if (
    (operation !== "ADD" &&
      operation !== "SUBTRACT" &&
      operation !== "MULTIPLY" &&
      operation !== "DIVIDE") ||
    !inputValue
  ) {
    alert("IT'S INVALID"); // Show error if invalid
    return;
  }

  let operator; // Symbol of the operation

  // Perform the correct operation
  if (operation === "ADD") {
    result = result + inputValue;
    operator = "+";
  } else if (operation === "SUBTRACT") {
    result = result - inputValue;
    operator = "-";
  } else if (operation === "MULTIPLY") {
    result = result * inputValue;
    operator = "*";
  } else if (operation === "DIVIDE") {
    result = result / inputValue;
    operator = "/";
  }

  // Display output and log the operation
  writeOutput(intialResult, inputValue, operator);
  creatLogOutput(operation, intialResult, inputValue, result);
}

//--------------------

// Wrapper functions for each operation
function sum() {
  calculate("ADD");
}

function subtract() {
  calculate("SUBTRACT");
}

function multiply() {
  calculate("MULTIPLY");
}

function divide() {
  calculate("DIVIDE");
}

//--------------------

// Event listeners for buttons
addElm.addEventListener("click", sum);
minusElm.addEventListener("click", subtract);
multiplyElm.addEventListener("click", multiply);
divideElm.addEventListener("click", divide);

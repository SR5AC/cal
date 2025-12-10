// Set a default starting value
const defaultValue = 0;

// Initialize the result with the default value
let result = defaultValue;

// Array to store all operation logs
const logEnteries = [];

//--------------------

// Function to display the result and the operation description
function writeOutput(intialResult, inputValue, operand) {
  // Create a string describing the operation (e.g., "5 + 3")
  const operationDesc = `${intialResult} ${operand} ${inputValue}`;

  // Show the current result (assumes writeResult is defined elsewhere)
  writeResult(result);

  // Show the operation description (assumes writeOperation is defined elsewhere)
  writeOperation(operationDesc);
}

//--------------------

// Function to create and store a log entry for each operation
function creatLogOutput(operationId, preResult, inputValue, finalResult) {
  // Build a log object with details of the operation
  const logObject = {
    operation: operationId, // Type of operation (ADD, SUBTRACT, etc.)
    preResult: preResult, // Result before the operation
    operand: inputValue, // Value used in the operation
    result: finalResult, // Result after the operation
  };

  // Save the log object in the logEntries array
  logEnteries.push(logObject);

  // Print the log array to the console for debugging
  console.log(logEnteries);
}

//--------------------

// Function to add input value to the current result
function sum() {
  const intialResult = result; // Store current result before operation
  inputValue = +inputElm.value; // Get input value from the input element
  result = result + inputValue; // Perform addition

  writeOutput(intialResult, inputValue, "+"); // Display output
  creatLogOutput("ADD", intialResult, inputValue, result); // Log the operation
}

//--------------------

// Function to subtract input value from the current result
function subtract() {
  const intialResult = result;
  inputValue = +inputElm.value;
  result = result - inputValue;

  writeOutput(intialResult, inputValue, "-");
  creatLogOutput("SUBTRACT", intialResult, inputValue, result);
}

//--------------------

// Function to multiply the current result by the input value
function multiply() {
  const intialResult = result;
  inputValue = +inputElm.value;
  result = result * inputValue;

  writeOutput(intialResult, inputValue, "*");
  creatLogOutput("MULTIPLY", intialResult, inputValue, result);
}

//--------------------

// Function to divide the current result by the input value
function divide() {
  const intialResult = result;
  inputValue = +inputElm.value;
  result = result / inputValue;

  writeOutput(intialResult, inputValue, "/");
  creatLogOutput("DIVIDE", intialResult, inputValue, result);
}

//--------------------

// Event listeners for buttons (assumes addElm, minusElm, etc. are defined elsewhere)
addElm.addEventListener("click", sum);
minusElm.addEventListener("click", subtract);
multiplyElm.addEventListener("click", multiply);
divideElm.addEventListener("click", divide);

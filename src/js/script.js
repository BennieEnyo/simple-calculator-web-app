const firstNumberInput = document.getElementById('firstNumber');
const secondNumberInput = document.getElementById('secondNumber');
const addBtn = document.getElementById('addBtn');
const subtractBtn = document.getElementById('subtractBtn');
const multiplyBtn = document.getElementById('multiplyBtn');
const divideBtn = document.getElementById('divideBtn');
const resultDisplay = document.getElementById('resultDisplay');
const errorDisplay = document.getElementById('errorDisplay');

function validateInputs() {
  const firstNumber = firstNumberInput.value.trim();
  const secondNumber = secondNumberInput.value.trim();
  
  if (firstNumber === '' || secondNumber === '') {
    errorDisplay.textContent = 'Error: Please enter both numbers';
    return null;
  }
  
  const num1 = parseFloat(firstNumber);
  const num2 = parseFloat(secondNumber);
  
  if (isNaN(num1) || isNaN(num2)) {
    errorDisplay.textContent = 'Invalid input: Please enter valid numbers';
    return null;
  }
  
  errorDisplay.textContent = '';
  
  return { num1, num2 };
}

function add() {
  const inputs = validateInputs();
  if (inputs === null) return;
  
  const result = inputs.num1 + inputs.num2;
  resultDisplay.textContent = `Result: ${result}`;
}

function subtract() {
  const inputs = validateInputs();
  if (inputs === null) return;
  
  const result = inputs.num1 - inputs.num2;
  resultDisplay.textContent = `Result: ${result}`;
}

function multiply() {
  const inputs = validateInputs();
  if (inputs === null) return;
  
  const result = inputs.num1 * inputs.num2;
  resultDisplay.textContent = `Result: ${result}`;
}

function divide() {
  const inputs = validateInputs();
  if (inputs === null) return;
  
  if (inputs.num2 === 0) {
    errorDisplay.textContent = 'Error: Cannot divide by zero';
    return;
  }
  
  const result = inputs.num1 / inputs.num2;
  resultDisplay.textContent = `Result: ${result}`;
}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', divide);

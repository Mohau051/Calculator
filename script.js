// Calculator state
let currentOperand = '0';
let previousOperand = '';
let operation = null;
let resetCurrentOperand = false;

// DOM Elements
const currentOperandElement = document.getElementById('current-operand');
const previousOperandElement = document.getElementById('previous-operand');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');
const backspaceButton = document.querySelector('[data-action="backspace"]');
const decimalButton = document.querySelector('[data-action="decimal"]');
const percentageButton = document.querySelector('[data-action="percentage"]');

// Update display function
function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    previousOperandElement.textContent = previousOperand;
}

// Format number for display
function formatDisplayNumber(number) {
    const stringNumber = number.toString();
    
    // If it's a decimal number
    if (stringNumber.includes('.')) {
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        // Limit decimal digits for display
        const limitedDecimalDigits = decimalDigits.substring(0, 8);
        return `${integerDisplay}.${limitedDecimalDigits}`;
    }
    
    // For integers
    return parseFloat(stringNumber).toLocaleString('en');
}

// Input a number
function inputNumber(number) {
    if (resetCurrentOperand) {
        currentOperand = '';
        resetCurrentOperand = false;
    }
    
    // Prevent multiple leading zeros
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        // Limit input length
        if (currentOperand.length < 12) {
            currentOperand += number;
        }
    }
    
    updateDisplay();
}

// Input a decimal point
function inputDecimal() {
    if (resetCurrentOperand) {
        currentOperand = '0.';
        resetCurrentOperand = false;
        updateDisplay();
        return;
    }
    
    if (!currentOperand.includes('.')) {
        currentOperand += '.';
    }
    
    updateDisplay();
}

// Handle operations (+, -, ×, ÷)
function handleOperation(op) {
    const operationSymbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷'
    };
    
    if (currentOperand === '') return;
    
    if (previousOperand !== '') {
        calculateResult();
    }
    
    operation = op;
    previousOperand = `${formatDisplayNumber(currentOperand)} ${operationSymbols[op]}`;
    resetCurrentOperand = true;
    updateDisplay();
}

// Calculate result
function calculateResult() {
    if (previousOperand === '' || operation === null || resetCurrentOperand) return;
    
    const prev = parseFloat(previousOperand.split(' ')[0].replace(/,/g, ''));
    const current = parseFloat(currentOperand);
    let result;
    
    // Handle division by zero
    if (operation === 'divide' && current === 0) {
        alert("Cannot divide by zero!");
        clearCalculator();
        return;
    }
    
    switch (operation) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Round to avoid floating point precision issues
    result = Math.round(result * 100000000) / 100000000;
    
    currentOperand = result.toString();
    operation = null;
    previousOperand = '';
    resetCurrentOperand = true;
    
    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    resetCurrentOperand = false;
    updateDisplay();
}

// Backspace function
function backspace() {
    if (currentOperand.length > 1) {
        currentOperand = currentOperand.slice(0, -1);
    } else {
        currentOperand = '0';
    }
    updateDisplay();
}

// Percentage function
function percentage() {
    if (currentOperand === '0' || currentOperand === '') return;
    
    currentOperand = (parseFloat(currentOperand) / 100).toString();
    updateDisplay();
}

// Event Listeners for Number Buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Check if button has a data-number attribute (for numbers 0-9)
        if (button.hasAttribute('data-number')) {
            inputNumber(button.getAttribute('data-number'));
        }
    });
});

// Event Listeners for Operator Buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.getAttribute('data-action');
        
        switch (action) {
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                handleOperation(action);
                break;
            case 'equals':
                calculateResult();
                break;
            case 'clear':
                clearCalculator();
                break;
            case 'backspace':
                backspace();
                break;
            case 'decimal':
                inputDecimal();
                break;
            case 'percentage':
                percentage();
                break;
        }
    });
});

// Keyboard support
document.addEventListener('keydown', event => {
    if (event.key >= 0 && event.key <= 9) {
        inputNumber(event.key);
    } else if (event.key === '.') {
        inputDecimal();
    } else if (event.key === '+' || event.key === '-') {
        handleOperation(event.key === '+' ? 'add' : 'subtract');
    } else if (event.key === '*' || event.key === 'x') {
        handleOperation('multiply');
    } else if (event.key === '/') {
        handleOperation('divide');
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculateResult();
    } else if (event.key === 'Escape' || event.key === 'Delete') {
        clearCalculator();
    } else if (event.key === 'Backspace') {
        backspace();
    } else if (event.key === '%') {
        percentage();
    }
});

// Initialize calculator display
updateDisplay();

// Add visual feedback for button presses
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', () => {
        button.style.opacity = '0.7';
    });
    
    button.addEventListener('mouseup', () => {
        button.style.opacity = '1';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.opacity = '1';
    });
});
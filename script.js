const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let previousInput = '';
let activeOperator = null;
let resetScreenNext = false;

// 1. Math calculation logic remains exactly the same
const calculate = (a, b, operator) => {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    
    if (isNaN(num1) || isNaN(num2)) return '';

    switch (operator) {
        case '+': return (num1 + num2).toString();
        case '-': return (num1 - num2).toString();
        case '*': return (num1 * num2).toString();
        case '/': return num2 === 0 ? 'Error' : (num1 / num2).toString();
        default: return b;
    }
};

// 2. NEW: A dedicated function to handle what shows on the screen
const updateDisplay = () => {
    if (activeOperator) {
        if (resetScreenNext) {
            // If you just clicked an operator, show the first number and the symbol (e.g., "5 + ")
            display.textContent = `${previousInput} ${activeOperator}`;
        } else {
            // If you are typing the second number, show the full equation (e.g., "5 + 3")
            display.textContent = `${previousInput} ${activeOperator} ${currentInput}`;
        }
    } else {
        // If there is no operator active, just show the current number
        display.textContent = currentInput;
    }
};

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const isOperator = e.target.classList.contains('operator');
        const isAction = e.target.classList.contains('action');
        const action = e.target.dataset.action;
        const value = e.target.textContent;

        if (isAction) {
            if (action === 'clear') {
                currentInput = '0';
                previousInput = '';
                activeOperator = null;
            } else if (action === '=') {
                if (activeOperator && previousInput) {
                    currentInput = calculate(previousInput, currentInput, activeOperator);
                    activeOperator = null; // Clear the operator so the symbol disappears after calculating
                    previousInput = '';
                    resetScreenNext = true;
                }
            }
            // Update the screen after an action
            updateDisplay();
            return;
        }

        if (isOperator) {
            // If we chain operators (e.g., 5 + 3 + 2), calculate the intermediate step first
            if (activeOperator && !resetScreenNext) {
                currentInput = calculate(previousInput, currentInput, activeOperator);
            }
            activeOperator = action;
            previousInput = currentInput;
            resetScreenNext = true;
            
            // Update the screen after clicking an operator
            updateDisplay();
            return;
        }

        // Handle number inputs
        if (resetScreenNext) {
            currentInput = value;
            resetScreenNext = false;
        } else {
            if (value === '.' && currentInput.includes('.')) return;
            currentInput = currentInput === '0' && value !== '.' ? value : currentInput + value;
        }

        // Update the screen after typing a number
        updateDisplay();
    });
});
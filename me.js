const display = document.getElementById('display');

function append(value) {
    if (display.textContent === '0' || display.textContent === 'Error') {
        display.textContent = '';
    }
    
    const lastChar = display.textContent.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];
    
    // Prevent multiple operators in a row
    if (operators.includes(value) && operators.includes(lastChar)) {
        return;
    }
    
    // Prevent multiple decimal points in the same number
    if (value === '.') {
        const parts = display.textContent.split(/[\+\-\*\/\%]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes('.')) {
            return;
        }
    }
    
    display.textContent += value;
}

function clearDisplay() {
    display.textContent = '0';
}

function deleteLast() {
    if (display.textContent.length > 1) {
        display.textContent = display.textContent.slice(0, -1);
    } else {
        clearDisplay();
    }
}

function calculate() {
    try {
        let expression = display.textContent;
        
        if (!expression || expression === '0') {
            return;
        }
        
        // Handle division by zero
        if (expression.includes('/0')) {
            display.textContent = 'Error';
            return;
        }
        
        // Handle percentage
        expression = expression.replace(/%/g, '/100');
        
        let result = eval(expression);
        
        if (result === Infinity || result === -Infinity || isNaN(result)) {
            display.textContent = 'Error';
            return;
        }
        
        // Format result
        if (Number.isInteger(result)) {
            display.textContent = result.toString();
        } else {
            display.textContent = parseFloat(result.toFixed(8)).toString();
        }
    } catch (error) {
        display.textContent = 'Error';
    }
}

// Enhanced keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    // Prevent default for calculator keys
    if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '%', '.', 'Enter', 'Backspace', 'c', 'C', 'Escape'].includes(key)) {
        e.preventDefault();
    }
    
    if (/[\d]/.test(key)) {
        append(key);
    } else if (['+', '-', '*', '/', '%', '.'].includes(key)) {
        append(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key.toLowerCase() === 'c') {
        clearDisplay();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});

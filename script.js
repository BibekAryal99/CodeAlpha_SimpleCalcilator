let display = document.getElementById('display');

function appendToDisplay(value) {
    // Prevent multiple decimal points in a number
    if (value === '.') {
        const lastNumber = display.value.split(/[-+*/]/).pop();
        if (lastNumber.includes('.')) {
            return;
        }
    }

    // Prevent operators from being added consecutively
    const lastChar = display.value.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar) && ['+', '-', '*', '/'].includes(value)) {
        // Replace the last operator with the new one
        display.value = display.value.slice(0, -1) + value;
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Replace × with * for evaluation
        let expression = display.value.replace(/×/g, '*');

        // Validate the expression to prevent code execution
        if (/^[0-9+\-*/.() ]+$/.test(expression)) {
            // Use Function constructor instead of eval for safety
            const result = new Function('return ' + expression)();

            // Check if result is a valid number
            if (isNaN(result) || !isFinite(result)) {
                display.value = 'Error';
            } else {
                // Format result to avoid long decimal numbers
                display.value = parseFloat(result.toFixed(10)).toString();
            }
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Keyboard support
document.addEventListener('keydown', function (event) {
    const key = event.key;

    // Handle number keys
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    }
    // Handle operator keys
    else if (key === '+') {
        appendToDisplay('+');
    }
    else if (key === '-') {
        appendToDisplay('-');
    }
    else if (key === '*') {
        appendToDisplay('*');
    }
    else if (key === '/') {
        event.preventDefault(); // Prevent browser search shortcut
        appendToDisplay('/');
    }
    // Handle decimal point
    else if (key === '.') {
        appendToDisplay('.');
    }
    // Handle Enter key for calculation
    else if (key === 'Enter' || key === '=') {
        calculate();
    }
    // Handle Backspace for delete
    else if (key === 'Backspace') {
        deleteLast();
    }
    // Handle Escape key for clear
    else if (key === 'Escape') {
        clearDisplay();
    }
});

// Prevent context menu on calculator for better UX
document.addEventListener('contextmenu', function (event) {
    if (event.target.closest('.calculator')) {
        event.preventDefault();
    }
});
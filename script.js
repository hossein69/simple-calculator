// Function to append numbers/operators to display
function appendToDisplay(value) {
    document.getElementById('display').value += value;
}

// Function to clear the display
function clearDisplay() {
    document.getElementById('display').value = '';
}

// Function to calculate the result
function calculate() {
    try {
        // Get the expression from display
        let expression = document.getElementById('display').value;
        
        // Check if display is empty
        if (expression === '') {
            alert('Please enter a calculation');
            return;
        }
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Display the result
        document.getElementById('display').value = result;
    } 
    catch (error) {
        // Handle any errors (like invalid expressions)
        alert('Invalid expression');
        clearDisplay();
    }
}

// Optional: Add keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Allow numbers, operators, and decimal point
    if (/[0-9\+\-\*\/\.]/.test(key)) {
        appendToDisplay(key);
    }
    // Enter key for calculation
    else if (key === 'Enter') {
        calculate();
    }
    // Escape key for clear
    else if (key === 'Escape') {
        clearDisplay();
    }
    // Backspace to delete last character
    else if (key === 'Backspace') {
        let display = document.getElementById('display');
        display.value = display.value.slice(0, -1);
    }
});
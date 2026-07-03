// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
    switch (operation) {
        case "add":
            return x + y;

        case "subtract":
            return x - y;

        case "multiply":
            return x * y;

        case "divide":
            return x / y;

        default:
            return null;
    }
}

let num1;
let num2;
let operation;
let result;

do {
// COLLECT FIRST NUMBER FROM USER
 num1 = Number(prompt("Enter the first number:"));
// COLLECT SECOND NUMBER FROM USER
 num2 = Number(prompt("Enter the second number:"));
// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
 operation = prompt("Enter an operation: add, subtract, multiply, or divide")
        .toLowerCase();
// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
  // Calculate result
    result = calculate(num1, num2, operation);

    // Check for valid operation
    if (result === null) {
        alert("Invalid operation! Please enter add, subtract, multiply, or divide.");
    }

} while (result === null);

// Display result
alert("The result is " + result + ".");


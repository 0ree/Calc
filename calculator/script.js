let expression = "";
let justCalculated = false;

const result = document.getElementById("result");
const previous = document.getElementById("previous");

function appendNumber(number) {
    if (justCalculated) {
        expression = "";
        justCalculated = false;
    }

    expression += number;
    updateDisplay();
}

function appendOperator(operator) {
    if (justCalculated) {
        justCalculated = false;
    }

    if (expression === "" && operator !== "-") {
        return;
    }

    if (/[+\-*/%]$/.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    updateDisplay();
}

function appendDecimal() {
    if (justCalculated) {
        expression = "";
        justCalculated = false;
    }

    const currentNumber = expression.split(/[+\-*/%]/).pop();

    if (!currentNumber.includes(".")) {
        expression += currentNumber === "" ? "0." : ".";
    }

    updateDisplay();
}

function updateDisplay() {
    result.value = expression || "0";
}

function clearDisplay() {
    expression = "";
    previous.textContent = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLast() {
    if (justCalculated) {
        clearDisplay();
        return;
    }

    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (expression === "") return;

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        if (/[+\-*/%.]$/.test(expression)) {
            throw new Error("Incomplete expression");
        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Cannot divide by zero");
        }

        previous.textContent = expression + " =";

        expression = String(
            Number.parseFloat(answer.toPrecision(12))
        );

        result.value = expression;
        justCalculated = true;
    } catch (error) {
        result.value = error.message === "Cannot divide by zero"
            ? "Cannot divide by 0"
            : "Invalid Input";

        expression = "";
        justCalculated = true;
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        appendNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        appendOperator(key);
    } else if (key === ".") {
        appendDecimal();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearDisplay();
    }
});

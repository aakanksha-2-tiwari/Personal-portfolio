const result = document.getElementById("result");
const previous = document.getElementById("previous");

let expression = "";

function updateDisplay() {
    result.value = expression || "0";
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        const answer = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        previous.textContent = expression + " =";

        expression = String(
            Number.parseFloat(answer.toPrecision(12))
        );

        updateDisplay();

    } catch {
        result.value = "Error";
        expression = "";
    }
}

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            previous.textContent = "";
            updateDisplay();
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (action === "percent") {
            if (expression && /[\d.]$/.test(expression)) {
                expression += "/100";
                calculate();
            }
            return;
        }

        if (action === "sign") {
            if (!expression) return;

            if (expression.startsWith("-(") && expression.endsWith(")")) {
                expression = expression.slice(2, -1);
            } else {
                expression = "-(" + expression + ")";
            }

            updateDisplay();
            return;
        }

        if (value !== undefined) {

            if (value === ".") {
                const currentNumber = expression.split(/[+\-*/]/).pop();

                if (currentNumber.includes(".")) return;

                if (!currentNumber) expression += "0";
            }

            if (["+", "-", "*", "/"].includes(value)) {
                if (!expression && value !== "-") return;

                if (/[+\-*/]$/.test(expression)) {
                    expression = expression.slice(0, -1);
                }
            }

            expression += value;
            updateDisplay();
        }

    });

});

// Keyboard support

document.addEventListener("keydown", event => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        expression += key;
        updateDisplay();
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        if (expression && !/[+\-*/]$/.test(expression)) {
            expression += key;
            updateDisplay();
        }
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        updateDisplay();
    }

    else if (key === "Escape") {
        expression = "";
        previous.textContent = "";
        updateDisplay();
    }

});
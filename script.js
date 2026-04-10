console.log('Holla');

const querySelect = (e) => document.querySelector(e);

// DOM variables
const buts = document.querySelectorAll('button');

// Functions
function factorial(n) {
    n = parseFloat(n);
    if (n < 0) return "Error";
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}

function percentage(n) {
    if (n == 0) return 0;
    return n / 100;
}

// Output is an <input>, so we use .value
const output = document.querySelector(".output");

const operandButtons = document.querySelectorAll("button[data-type='operand']");
const operatorButtons = document.querySelectorAll("button[data-type='operator']");
const clearButton = document.querySelector("button[data-type='clear']");

let isOperator = false;
let equation = [];

// --- Operand buttons (numbers and decimal) ---
operandButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const val = e.target.value;

        if (output.value == "0") {
            output.value = val;
        } else if (isOperator) {
            isOperator = false;
            output.value = val;
        } else if (val === "." && output.value.includes(".")) {
            // prevent multiple decimals
            return;
        } else {
            output.value = output.value + val;
        }
    });
});

// --- Operator buttons (arithmetic, factorial, invert, %) ---
operatorButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const val = e.target.value;

        // remove active from all ops, add to clicked
        operatorButtons.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");

        switch (val) {
            case "%":
                output.value = parseFloat(output.value) / 100;
                break;

            case "invert":
                output.value = parseFloat(output.value) * -1;
                break;

            case "!":
                output.value = factorial(parseFloat(output.value));
                break;

            case "=":
                equation.push(output.value);
                try {
                    output.value = eval(equation.join(""));
                } catch {
                    output.value = "Error";
                }
                equation = [];
                isOperator = false;
                // remove active highlight after evaluating
                operatorButtons.forEach(b => b.classList.remove("active"));
                break;

            default:
                // val is +, -, *, /
                let lastItem = equation[equation.length - 1];
                if (["/", "*", "+", "-"].includes(lastItem) && isOperator) {
                    // replace last operator if user changes their mind
                    equation.pop();
                    equation.push(val);
                } else {
                    equation.push(output.value);
                    equation.push(val);
                }
                isOperator = true;
                break;
        }
    });
});

// --- Clear button ---
clearButton.addEventListener("click", () => {
    output.value = "0";
    equation = [];
    isOperator = false;
    operatorButtons.forEach(b => b.classList.remove("active"));
});

// --- Prevent form submission ---
const form = document.getElementById("calcForm");
form.addEventListener('submit', (e) => {
    e.preventDefault();
});
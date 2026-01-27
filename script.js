// Mathematical operation functions

const add = (n1, n2) => n1 + n2;

const subtract = (n1, n2) => n1 - n2;

const multiply = (n1, n2) => n1 * n2;

const divide = (n1, n2) => {
  if (n2 === 0) {
    return "Error";
  }
  return n1 / n2;
};

const remainder = (n1, n2) => n1 % n2;

// operation selector object
const operation = {
  "+": add,
  "-": subtract,
  "*": multiply,
  "/": divide,
  "%": remainder,
};

function operate(num1, opt, num2) {
  const selFunc = operation[opt];

  if (selFunc) {
    return selFunc(num1, num2);
  } else {
    return "Invalid";
  }
}

const input = document.querySelector(".input-box");

const number1 = document.querySelector("#num1");
const operator = document.querySelector("#op");
const number2 = document.querySelector("#num2");

const isFloat = (n) => n % 1 !== 0;
const clear = document.querySelector(".clear");
const backspace = document.querySelector("#bs");
const equal = document.querySelector("#equal");

let val1 = "";
let op = "";
let val2 = "";
let isFinished = false; // variable to check if the current operation is finished or not

//function to update the display on screen
function updateDisplay() {
  let displayOp = op;
  if (op === "/") displayOp = "÷";
  if (op === "*") displayOp = "x";

  number1.textContent = val1;
  operator.textContent = displayOp;
  number2.textContent = val2;

  if (val1 == "" && op == "" && val2 == "") {
    number1.textContent = "0";
  }
}

updateDisplay();

// button eventhandeler
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("calc-btn")) {
    if (e.target.classList.contains("number")) {
      const num = e.target.value;

      // checking for allowed decimal values
      if (num === ".") {
        // selecting which val we are working with
        const currentVal = op === "" ? val1 : val2;
        //check if decimal is already present
        if (currentVal.includes(".")) return;

        // if "." is pressed and values are empty, then it begins with 0
        if (currentVal == "") {
          if (op === "") val1 = 0;
          else val2 = 0;
        }
      }

      if (op === "") {
        if (isFinished) {
          val1 = num;
          updateDisplay();
          isFinished = false;
        } else {
          val1 += num;
          updateDisplay();
        }
      } else {
        val2 += num;
        updateDisplay();
      }
    }

    if (e.target.classList.contains("operator")) {
      // if operator is pressed after one set of calculation
      if (val1 !== "" && op !== "" && val2 !== "") {
        let res = operate(Number(val1), op, Number(val2));
        // fixing decimal number to 2 points
        if (typeof res === "number" && isFloat(res)) {
          res = res.toFixed(2);
        }
        val1 = res.toString();
        val2 = "";
        updateDisplay();
      }

      op = e.target.value;
      updateDisplay();
    }
  }
});

clear.addEventListener("click", () => {
  val1 = op = val2 = "";
  updateDisplay();
});

backspace.addEventListener("click", () => {
  if (val2 !== "") {
    val2 = val2.slice(0, -1);
  } else if (op !== "") {
    op = "";
  } else {
    val1 = val1.slice(0, -1);
  }

  updateDisplay();
});

equal.addEventListener("click", () => {
  if (val2 === "") {
    return;
  }

  let res = operate(Number(val1), op, Number(val2));
  // fixing decimal number to 2 points
  if (typeof res === "number" && isFloat(res)) {
    res = res.toFixed(2);
  }
  val1 = res.toString();
  val2 = "";
  op = "";
  isFinished = true;
  updateDisplay();
});

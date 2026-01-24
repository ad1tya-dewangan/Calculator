// Mathematical operation functions

const add = (n1, n2) => n1 + n2;

const subtract = (n1, n2) => n1 - n2;

const multiply = (n1, n2) => n1 * n2;

const divide = (n1, n2) => n1 / n2;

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
    return "Invalid Operator";
  }
}

const input = document.querySelector(".input-box");

const number1 = document.querySelector("#num1");
const operator = document.querySelector("#op");
const number2 = document.querySelector("#num2");

const isFloat = (n) => n % 1 !== 0;
const clear = document.querySelector(".clear");
const equal = document.querySelector("#equal");

let val1 = "";
let op = "";
let val2 = "";
let isFinished = false;

function updateDisplay() {
  number1.textContent = val1;
  operator.textContent = op;
  number2.textContent = val2;

  if (val1 == "" && op == "" && val2 == "") {
    number1.textContent = "0";
  }
}

updateDisplay();

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("calc-btn")) {
    if (e.target.classList.contains("number")) {
      const num = e.target.value;

      if (op === "") {
        if (isFinished) {
          val1 = num;
          console.log(val1);
          updateDisplay();
          isFinished = false;
        } else {
          val1 += num;
          console.log(val1);
          updateDisplay();
        }
      } else {
        val2 += num;
        console.log(val2);
        updateDisplay();
      }
    }

    if (e.target.classList.contains("operator")) {
      op = e.target.value;
      console.log(op);
      updateDisplay();
    }
  }
});

clear.addEventListener("click", () => {
  val1 = op = val2 = "";
  updateDisplay();
});

equal.addEventListener("click", () => {
  let res = operate(Number(val1), op, Number(val2));
  if (isFloat(res)) {
    res = res.toFixed(2);
  }
  console.log(res);
  val1 = res.toString();
  val2 = "";
  op = "";
  isFinished = true;
  updateDisplay();
});

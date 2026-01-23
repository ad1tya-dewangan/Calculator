const add = (n1, n2) => n1 + n2;

const subtract = (n1, n2) => n1 - n2;

const multiply = (n1, n2) => n1 * n2;

const divide = (n1, n2) => n1 / n2;

const remainder = (n1, n2) => n1 % n2;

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

const number1 = document.querySelector(".num1");
const operator = document.querySelector(".op");
const number2 = document.querySelector(".num2");

const isFloat = (n) => n % 1 !== 0;
const clear = document.querySelector(".clear");
const equal = document.querySelector("#equal");

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("calc-btn")) {
    if (e.target.classList.contains("number")) {
      if (operator.textContent === "") {
        number1.append(e.target.value);
        console.log(number1.textContent);
        input.textContent = "";
        input.appendChild(number1);
      } else {
        number2.append(e.target.value);
        console.log(number2.textContent);
        input.appendChild(number2);
      }
    }

    if (e.target.classList.contains("operator")) {
      operator.append(e.target.value);
      console.log(operator.textContent);
      input.appendChild(operator);
    }
  }
});

clear.addEventListener("click", () => {
  input.innerText = "";
  number1.innerText = "";
  operator.innerText = "";
  number2.innerText = "";
});

equal.addEventListener("click", () => {
  let res = operate(
    Number(number1.textContent),
    operator.textContent,
    Number(number2.textContent),
  );
  if (isFloat(res)) {
    res = res.toFixed(2);
  }
  console.log(res);
  input.innerText = "";
  input.textContent = res;
  operator.innerText = "";
  number1.textContent = "";
  number2.textContent = "";
  number1.append(res);
});

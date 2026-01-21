const add = (n1, n2) => n1 + n2;

const subtract = (n1, n2) => n1 - n2;

const multiply = (n1, n2) => n1 * n2;

const divide = (n1, n2) => n1 / n2;

const operation = {
  "+": add,
  "-": subtract,
  "*": multiply,
  "/": divide,
};

function operate(num1, operator, num2) {
  const selFunc = operation[operator];

  if (selFunc) {
    return selFunc(num1, num2);
  } else {
    return "Invalid Operator";
  }
}

console.log(operate(6, "*", 9));

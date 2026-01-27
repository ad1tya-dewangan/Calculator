# 🧮 Modern JS Calculator

<a href="https://ad1tya-dewangan.github.io/Calculator/" target="_blank" rel="noopener noreferrer"> Live Demo 👈</a>

---

A sleek, functional calculator built with **Vanilla JavaScript**, featuring a dark aesthetic and robust edge-case handling. This project focuses on the "Display vs. Data" logic, ensuring a smooth user experience similar to physical calculator.

---

## 🚀 Features

- **Chained Calculations**: Support for continuous operations (e.g., 5 + 5 \* 2) without needing to press "Equal" between steps.
- **Intelligent Display**: Uses a translation layer to show professional math symbols (×, ÷) while maintaining standard JS operators internally.
- **Precision Math**: Handles floating-point numbers accurately using `.toFixed(2)` for clean results.
- **Error Prevention**:
  - **Division by Zero**: Gracefully handles division by zero by returning an "Error" state.
  - **Decimal Guard**: Prevents multiple decimal points in a single number string.
  - **Empty State Logic**: Guard clauses prevent invalid or `NaN` results when buttons are pressed out of order.

---

## 🛠️ Technical Stack

- **HTML5**: Semantic structure for calculator buttons and display.
- **CSS3**: Flexbox for alignment, transitions for button active states, and custom styling for a modern look.
- **JavaScript (ES6)**:
  - Event Delegation for efficient button handling.
  - Custom `operate()` logic using an object-mapping pattern.
  - Refactored helper functions for decimal management and display updates.

---

## 📖 Lessons Learned

- **State Management**: Learning to keep "Visual State" and "Logic State" separate to allow for pretty symbols without breaking math calculations.
- **Defensive Programming**: Identifying and coding for edge cases before they cause bugs.
- **Refactoring**: Moving complex logic into small, reusable functions to maintain a clean and readable codebase.

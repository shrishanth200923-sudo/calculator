# Ex.No:06 JavaScript Calculator
## Date:2.12.2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
##index.html
~~~
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>JavaScript Calculator</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="calc">
  <h1>Calculator</h1>
  <div class="screen" aria-live="polite">
    <div id="expression" class="expression"></div>
    <div id="result" class="result">0</div>
  </div>
  <div class="keys">
    <button class="key clear" data-action="clear">C</button>
    <button class="key clear" data-action="delete">DEL</button>
    <button class="key op" data-op="÷">÷</button>
    <button class="key op" data-op="×">×</button>

    <button class="key" data-num="7">7</button>
    <button class="key" data-num="8">8</button>
    <button class="key" data-num="9">9</button>
    <button class="key op" data-op="−">−</button>

    <button class="key" data-num="4">4</button>
    <button class="key" data-num="5">5</button>
    <button class="key" data-num="6">6</button>
    <button class="key op" data-op="+">+</button>

    <button class="key" data-num="1">1</button>
    <button class="key" data-num="2">2</button>
    <button class="key" data-num="3">3</button>
    <button class="key equals" data-action="equals">=</button>

    <button class="key zero" data-num="0">0</button>
    <button class="key" data-num=".">.</button>
  </div>
  <p class="footer">Designed by <b>Shrishanth S</b></p>
</main>
<script src="script.js"></script>
</body>
</html>
~~~


## OUTPUT
<img width="941" height="897" alt="Screenshot 2026-12-02 180059" src="https://github.com/user-attachments/assets/b9597490-0aaa-4038-99d0-0e0c4f5018a4" />

<img width="917" height="892" alt="image" src="https://github.com/user-attachments/assets/82d4ae65-a6e7-43ba-83cf-1fdd83200347" />


## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.



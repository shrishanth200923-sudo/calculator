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
index.html
~~~html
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
script.js
~~~css
const exprEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

let tokens = [];       // finished numbers and operators, e.g. ['12', '+', '3']
let current = '';      // number being typed
let justEvaluated = false;
let error = false;

function update() {
  exprEl.textContent = tokens.join(' ');
  resultEl.textContent = current === '' ? (tokens.length ? tokens[tokens.length - 1] : '0') : current;
  resultEl.classList.toggle('error', error);
}

function clearAll() {
  tokens = [];
  current = '';
  justEvaluated = false;
  error = false;
  update();
}

function resetIfNeeded() {
  if (error) clearAll();
}

function inputNumber(d) {
  resetIfNeeded();
  if (justEvaluated) { tokens = []; current = ''; justEvaluated = false; }
  if (d === '.') {
    if (current.includes('.')) return;
    current = (current === '' || current === '-') ? current + '0.' : current + '.';
  } else {
    current = current === '0' ? d : current + d;
  }
  update();
}

function inputOperator(op) {
  resetIfNeeded();
  if (justEvaluated) { tokens = []; justEvaluated = false; }
  if (current === '' && tokens.length === 0) {
    if (op === '−') { current = '-'; update(); }   // allow a negative first number
    return;
  }
  if (current === '-') return;
  if (current === '') {
    tokens[tokens.length - 1] = op;               // replace the last operator
  } else {
    tokens.push(current, op);
    current = '';
  }
  update();
}

function deleteLast() {
  resetIfNeeded();
  if (justEvaluated) { clearAll(); return; }
  if (current !== '') {
    current = current.slice(0, -1);
  } else if (tokens.length) {
    tokens.pop();                                 // remove operator
    current = tokens.pop() || '';                 // bring the previous number back for editing
  }
  update();
}

function calculate(list) {
  const out = [parseFloat(list[0])];
  for (let i = 1; i < list.length; i += 2) {      // first pass: × and ÷
    const op = list[i];
    const n = parseFloat(list[i + 1]);
    if (op === '×' || op === '÷') {
      if (op === '÷' && n === 0) return null;     // division by zero
      const prev = out.pop();
      out.push(op === '×' ? prev * n : prev / n);
    } else {
      out.push(op, n);
    }
  }
  let r = out[0];
  for (let i = 1; i < out.length; i += 2) {       // second pass: + and −
    r = out[i] === '+' ? r + out[i + 1] : r - out[i + 1];
  }
  return r;
}

function equals() {
  resetIfNeeded();
  if (justEvaluated || (tokens.length === 0 && current === '')) return;
  if (current === '-') return;
  const list = current === '' ? tokens.slice(0, -1) : tokens.concat(current);
  if (list.length === 0) return;
  const shown = list.join(' ');
  const r = calculate(list);
  if (r === null || !isFinite(r)) {
    tokens = []; current = 'Cannot divide by 0'; error = true;
    update();
    exprEl.textContent = shown + ' =';
    return;
  }
  const text = String(parseFloat(r.toPrecision(12)));
  tokens = [];
  current = text;
  justEvaluated = true;
  update();
  exprEl.textContent = shown + ' =';
}

document.querySelector('.keys').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.num !== undefined) inputNumber(b.dataset.num);
  else if (b.dataset.op) inputOperator(b.dataset.op);
  else if (b.dataset.action === 'clear') clearAll();
  else if (b.dataset.action === 'delete') deleteLast();
  else if (b.dataset.action === 'equals') equals();
});

document.addEventListener('keydown', e => {
  const k = e.key;
  if (/^[0-9.]$/.test(k)) inputNumber(k);
  else if (k === '+') inputOperator('+');
  else if (k === '-') inputOperator('−');
  else if (k === '*' || k === 'x') inputOperator('×');
  else if (k === '/') { e.preventDefault(); inputOperator('÷'); }
  else if (k === 'Enter' || k === '=') { e.preventDefault(); equals(); }
  else if (k === 'Backspace') deleteLast();
  else if (k === 'Escape' || k === 'c' || k === 'C') clearAll();
});

update();
~~~
style.css
~~~javascript
:root{--bg1:#1b1f3b;--bg2:#3a1c71;--panel:#12152b;--key:#262b52;--keyhover:#323867;--op:#ff9f1c;--clear:#e63946;--eq:#2ec4b6;--text:#fff}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:"Segoe UI",Arial,sans-serif;background:linear-gradient(135deg,var(--bg1),var(--bg2));color:var(--text)}
.calc{width:340px;max-width:94vw;background:var(--panel);padding:22px;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
h1{margin:0 0 14px;font-size:20px;text-align:center;letter-spacing:3px;text-transform:uppercase;color:var(--op)}
.screen{background:#0a0c1c;border-radius:14px;padding:14px 16px;margin-bottom:18px;text-align:right;min-height:96px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}
.expression{min-height:22px;font-size:16px;color:#9aa0c7;word-break:break-all}
.result{font-size:38px;font-weight:600;word-break:break-all}
.result.error{font-size:20px;color:var(--clear)}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.key{height:60px;border:0;border-radius:14px;background:var(--key);color:var(--text);font-size:22px;cursor:pointer;transition:transform .08s,background .15s}
.key:hover{background:var(--keyhover)}
.key:active{transform:scale(.94)}
.op{background:var(--op);color:#1b1b1b;font-weight:700}
.op:hover{background:#ffb347}
.clear{background:var(--clear);font-size:18px;font-weight:700}
.clear:hover{background:#ff5964}
.equals{background:var(--eq);color:#10231f;font-weight:700;grid-row:span 2;height:auto}
.equals:hover{background:#4fe0d2}
.zero{grid-column:span 2}
.footer{margin:16px 0 0;text-align:center;font-size:13px;color:#9aa0c7}
.footer b{color:var(--op)}
~~~




## OUTPUT
<img width="846" height="921" alt="image" src="https://github.com/user-attachments/assets/7a5511a8-e9a0-4b28-8569-4344c4692dc3"/>
<img width="858" height="938" alt="Screenshot 2026-12-02 181747" src="https://github.com/user-attachments/assets/770c4eaa-2cb5-46d3-945f-dce80e06ae40" />




## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.



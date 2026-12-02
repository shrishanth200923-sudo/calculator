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

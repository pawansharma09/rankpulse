/**
 * Safe recursive-descent mathematical expression evaluator (zero eval / Function).
 * Supports + - * / ^, unary -, parentheses, pi, e, and scientific functions.
 */
function factorial(n) {
  if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n) return NaN;
  if (n > 170) return Infinity;
  let acc = 1;
  for (let i = 2; i <= n; i += 1) acc *= i;
  return acc;
}

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  const src = String(expr || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi');

  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      while (i < src.length && /[0-9.]/.test(src[i])) {
        numStr += src[i];
        i += 1;
      }
      // Handle scientific notation like 1e-5
      if (i < src.length && (src[i] === 'e' || src[i] === 'E') && /[0-9+-]/.test(src[i + 1] || '')) {
        numStr += src[i];
        i += 1;
        if (src[i] === '+' || src[i] === '-') {
          numStr += src[i];
          i += 1;
        }
        while (i < src.length && /[0-9]/.test(src[i])) {
          numStr += src[i];
          i += 1;
        }
      }
      const val = Number(numStr);
      if (Number.isNaN(val)) throw new Error('Invalid number');
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let word = '';
      while (i < src.length && /[a-zA-Z0-9_]/.test(src[i])) {
        word += src[i];
        i += 1;
      }
      tokens.push({ type: 'id', value: word.toLowerCase() });
      continue;
    }
    if ('+-*/^()!%'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    throw new Error('Invalid symbol');
  }
  return tokens;
}

export function evaluateScientific(expression, { angleMode = 'deg' } = {}) {
  const tokens = tokenize(expression);
  if (tokens.length === 0) return 0;

  let pos = 0;
  const toRad = (x) => (angleMode === 'deg' ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (angleMode === 'deg' ? (x * 180) / Math.PI : x);

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseAddSub() {
    let left = parseMulDiv();
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv() {
    let left = parsePower();
    while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      if (op === '/') {
        if (right === 0) throw new Error('Cannot divide by zero');
        left /= right;
      } else {
        left *= right;
      }
    }
    return left;
  }

  function parsePower() {
    const base = parseUnary();
    if (peek()?.type === 'op' && peek().value === '^') {
      consume();
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary() {
    if (peek()?.type === 'op' && (peek().value === '-' || peek().value === '+')) {
      const op = consume().value;
      const val = parseUnary();
      return op === '-' ? -val : val;
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let val = parsePrimary();
    while (peek()?.type === 'op' && (peek().value === '!' || peek().value === '%')) {
      const op = consume().value;
      if (op === '!') val = factorial(val);
      if (op === '%') val /= 100;
    }
    return val;
  }

  function callFn(name, arg) {
    switch (name) {
      case 'sin': return Math.sin(toRad(arg));
      case 'cos': return Math.cos(toRad(arg));
      case 'tan': return Math.tan(toRad(arg));
      case 'asin': return fromRad(Math.asin(arg));
      case 'acos': return fromRad(Math.acos(arg));
      case 'atan': return fromRad(Math.atan(arg));
      case 'sinh': return Math.sinh(arg);
      case 'cosh': return Math.cosh(arg);
      case 'tanh': return Math.tanh(arg);
      case 'sqrt': return Math.sqrt(arg);
      case 'cbrt': return Math.cbrt(arg);
      case 'ln': return Math.log(arg);
      case 'log': return Math.log10(arg);
      case 'exp': return Math.exp(arg);
      case 'abs': return Math.abs(arg);
      case 'fact': return factorial(arg);
      default: throw new Error('Unknown function');
    }
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) throw new Error('Incomplete expression');

    if (tok.type === 'num') {
      consume();
      return tok.value;
    }
    if (tok.type === 'id') {
      consume();
      if (tok.value === 'pi') return Math.PI;
      if (tok.value === 'e') return Math.E;
      if (peek()?.type === 'op' && peek().value === '(') {
        consume();
        const arg = parseAddSub();
        if (peek()?.type !== 'op' || peek().value !== ')') {
          throw new Error('Missing closing parenthesis');
        }
        consume();
        return callFn(tok.value, arg);
      }
      throw new Error('Invalid identifier');
    }
    if (tok.type === 'op' && tok.value === '(') {
      consume();
      const inner = parseAddSub();
      if (peek()?.type !== 'op' || peek().value !== ')') {
        throw new Error('Missing closing parenthesis');
      }
      consume();
      return inner;
    }
    throw new Error('Invalid expression');
  }

  const result = parseAddSub();
  if (pos < tokens.length) {
    throw new Error('Unexpected trailing input');
  }
  if (!Number.isFinite(result)) {
    throw new Error('Math Error');
  }
  // Clean floating point noise like sin(30°) = 0.49999999999999994
  return Math.abs(result) < 1e-12 ? 0 : Number(result.toPrecision(12));
}

export function formatCalcNumber(num) {
  if (!Number.isFinite(num)) return 'Error';
  if (num === 0) return '0';
  const abs = Math.abs(num);
  if (abs >= 1e12 || (abs > 0 && abs < 1e-8)) {
    return num.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return String(Number(num.toPrecision(10)));
}

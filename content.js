function solve(problemText) {
  const text = problemText.trim();

  // Try each operator pattern explicitly using the actual unicode characters
  let match;

  match = text.match(/(\d+)\s*\+\s*(\d+)/);
  if (match) return parseInt(match[1], 10) + parseInt(match[2], 10);

  // Unicode minus (U+2212), en-dash (U+2013), em-dash (U+2014), and regular hyphen
  match = text.match(/(\d+)\s*[\u2212\u2013\u2014\-]\s*(\d+)/);
  if (match) return parseInt(match[1], 10) - parseInt(match[2], 10);

  // Unicode multiplication sign
  match = text.match(/(\d+)\s*[×\*]\s*(\d+)/);
  if (match) return parseInt(match[1], 10) * parseInt(match[2], 10);

  // Unicode division sign
  match = text.match(/(\d+)\s*[÷\/]\s*(\d+)/);
  if (match) return parseInt(match[1], 10) / parseInt(match[2], 10);

  return null;
}

function setNativeValue(input, value) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  ).set;
  nativeInputValueSetter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

// Track how many digits have been "typed" for the current problem
let currentProblem = '';
let digitIndex = 0;

document.addEventListener('keydown', (e) => {
  const answerEl = document.querySelector('input.answer');
  const problemEl = document.querySelector('span.problem');
  if (!answerEl || !problemEl) return;
  if (document.activeElement !== answerEl) return;

  const problemText = problemEl.textContent.trim();
  if (!problemText) return;

  const answer = solve(problemText);
  if (answer === null) return;

  const digits = String(answer);

  // Reset index if it's a new problem
  if (problemText !== currentProblem) {
    currentProblem = problemText;
    digitIndex = 0;
  }

  // Only intercept number keys and backspace
  if (e.key === 'Enter' || e.key === 'Tab') return;

  if (e.key === 'Backspace') {
    e.preventDefault();
    e.stopPropagation();
    if (digitIndex > 0) {
      digitIndex--;
      setNativeValue(answerEl, digits.slice(0, digitIndex));
    }
    return;
  }

  // Ignore non-character keys (Shift, Ctrl, etc.)
  if (e.key.length !== 1) return;

  e.preventDefault();
  e.stopPropagation();

  digitIndex++;

  if (digitIndex >= digits.length) {
    // Last digit — fill full answer and submit
    setNativeValue(answerEl, digits);
    answerEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
    answerEl.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', keyCode: 13, bubbles: true }));
    answerEl.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', keyCode: 13, bubbles: true }));
  } else {
    // Show digits typed so far
    setNativeValue(answerEl, digits.slice(0, digitIndex));
  }
}, true);

console.log('Zetamac Bot active');

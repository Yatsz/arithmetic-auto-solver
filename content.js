function solve(problemText) {
  // Normalize unicode operators to ASCII
  const text = problemText
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');

  const match = text.match(/(-?\d+)\s*([+\-*/])\s*(-?\d+)/);
  if (!match) return null;

  const a = parseInt(match[1], 10);
  const op = match[2];
  const b = parseInt(match[3], 10);

  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    default: return null;
  }
}

function setNativeValue(input, value) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  ).set;
  nativeInputValueSetter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function tick() {
  const problemEl = document.querySelector('span.problem');
  const answerEl = document.querySelector('input.answer');
  if (!problemEl || !answerEl) return;

  const problemText = problemEl.textContent.trim();
  if (!problemText) return;

  const answer = solve(problemText);
  if (answer === null) return;

  setNativeValue(answerEl, String(answer));
  answerEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
  answerEl.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', keyCode: 13, bubbles: true }));
  answerEl.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', keyCode: 13, bubbles: true }));
}

// Run every 50ms for fast solving
const interval = setInterval(tick, 50);

// Stop when game ends (timer hits 0)
const observer = new MutationObserver(() => {
  const timeEl = document.querySelector('span.left');
  if (timeEl && timeEl.textContent.includes('0')) {
    // Check if end screen is visible
    const endDiv = document.querySelector('div.end');
    if (endDiv && endDiv.offsetParent !== null) {
      clearInterval(interval);
      observer.disconnect();
    }
  }
});

observer.observe(document.getElementById('game') || document.body, {
  childList: true,
  subtree: true,
  characterData: true,
});

console.log('Zetamac Bot active');

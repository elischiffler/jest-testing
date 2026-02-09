function div(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function containsNumbers(text) {
  for (let i = 0; i < text.length; i++) {
    if (/\d/.test(text[i])) return true;
  }
  return false;
}

exports.div = div;
exports.containsNumbers = containsNumbers;
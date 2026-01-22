const myFunctions = require("./main.js");

test("Testing div -- success", () => {
  const target = 2;
  const result = myFunctions.div(10, 5);
  expect(target).toBe(result);
});

test("Testing containsNumbers -- success", () => {
  const target = true;
  const result = myFunctions.containsNumbers("Hello123");
  expect(target).toBe(result);
});

test("Testing containsNumbers -- success", () => {
  const target = false;
  const result = myFunctions.containsNumbers("Hello World");
  expect(target).toBe(result);
});
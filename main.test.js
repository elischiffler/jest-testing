const myFunctions = require("./main.js");

test("Testing div -- success", () => {
  const target = 2;
  const result = myFunctions.div(10, 5);
  expect(target).toBe(result);
});

test("Testing div -- divide 0", () => {
  try {
    myFunctions.div(10, 0);
  } catch (error) {
    expect(error.message).toBe("Cannot divide by zero");
  }
});

test("Testing div -- negative numbers", () => {
  const target = -2;
  const result = myFunctions.div(-10, 5);
  expect(target).toBe(result);
});

test("Testing div -- decimal numbers", () => {
  const target = 2.5;
  const result = myFunctions.div(10, 4);
  expect(target).toBe(result);
});

test("Testing div -- zero numerator", () => {
  const target = 0;
  const result = myFunctions.div(0, 5);
  expect(target).toBe(result);
});

test("Testing containsNumbers -- numbers", () => {
  const target = true;
  const result = myFunctions.containsNumbers("Hello123");
  expect(target).toBe(result);
});

test("Testing containsNumbers -- no numbers", () => {
  const target = false;
  const result = myFunctions.containsNumbers("Hello World");
  expect(target).toBe(result);
});

test("Testing containsNumbers -- empty string", () => {
  const target = false;
  const result = myFunctions.containsNumbers("");
  expect(target).toBe(result);
});

test("Testing containsNumbers -- only numbers", () => {
  const target = true;
  const result = myFunctions.containsNumbers("12345");
  expect(target).toBe(result);
});

test("Testing containsNumbers -- special characters", () => {
  const target = true;
  const result = myFunctions.containsNumbers("!@#$%^&*()123");
  expect(target).toBe(result);
});
const fizzBuzz = (n) => {
  if (n < 1 || n > 10000) {
    return "the input is not valid";
  }
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(String(i));
    }
  }

  return result;
};
console.log(fizzBuzz(100));
// fizzBuzz(100);

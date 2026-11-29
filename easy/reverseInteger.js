const reverse = (int) => {
  const max = 2147483647;
  const min = -2147483648;
  if (int < min || int > max) {
    return 0;
  }

  const stepOne = String(int);
  const revStr = [];
  for (let i = 0; i < stepOne.length; i++) {
    revStr.unshift(stepOne[i]);
  }
  if (revStr[revStr.length - 1] === "-") {
    revStr.pop();
    revStr.unshift("-");
  }
  const final = Number(revStr.join(""));
  if (final < min || final > max) {
    return 0;
  }
  return final;
};

console.log(reverse(1534236469));

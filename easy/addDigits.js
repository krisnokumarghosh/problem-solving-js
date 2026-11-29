const addDigits = (num) => {
  let sum = 0;
  if (String(num).length === 1) {
    return num;
  }
  while (String(num).length >= 2) {
    for (let i = 0; i < String(num).length; i++) {
      sum += Number(String(num).split("")[i]);
    }
    num = sum;
    sum = 0;
  }
  return num;
};

// addDigits(38);
console.log(addDigits(9999));

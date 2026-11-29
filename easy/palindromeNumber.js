const isPalindrome = (x) => {
  const num = x.toString();
  const pali = [];
  for (let i = 0; i < num.length; i++) {
    pali.unshift(num[i]);
  }

  const join = pali.join("");

  if (x === Number(join)) {
    return true;
  } else {
    return false;
  }
};
isPalindrome(123);

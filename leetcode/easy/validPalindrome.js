const isPalindrome = (s) => {
  const filterdString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const reversed = filterdString.split("").reverse().join("");
  console.log(reversed);
  if (filterdString === reversed) {
    return true;
  }

  return false;
};

console.log(isPalindrome("A man, a plan, a canal: Panama"));

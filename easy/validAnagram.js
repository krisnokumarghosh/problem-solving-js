const isAnagram = (s, t) => {
  const sArr = s.trim().split("");
  const tArr = t.trim().split("");
  if (sArr.length !== tArr.length) {
    return false;
  }
  for (let i = 0; i < sArr.length; i++) {
    if (tArr.find((elem) => elem === sArr[i]) === undefined) {
      return false;
    }
  }
  return true;
};

console.log(isAnagram("anagram", "nagaram"));
// isAnagram("anagram", "nagaram");

// console.log(undefined === undefined)

const lengthOfLastWord = (s) => {
  const sToArr = s.trim().split(" ");
  return sToArr[sToArr.length - 1].length;
};

lengthOfLastWord("   fly me   to   the moon  ");

//-------------IT works but , it has TLE problem-------------------


// const isAnagram = (s, t) => {
//   const sArr = s.trim().split("");
//   const tArr = t.trim().split("");
//   if (sArr.length !== tArr.length) {
//     return false;
//   }
//   for (let i = 0; i < sArr.length; i++) {
//     if (
//       tArr.filter((elem) => elem === sArr[i]).length !==
//       sArr.filter((elem) => elem === sArr[i]).length
//     ) {
//       return false;
//     }
//   }
//   return true;
// };




// -----------------Methode-1-----------------------

// const isAnagram = (s, t) => {
//   if (s.length !== t.length) {
//     return false;
//   }
//   const characterCount = new Map();
//   for (let char of s) {
//     characterCount.set(char, (characterCount.get(char) || 0) + 1);
//   }

//   for (let char of t) {
//     if (!characterCount.has(char) || characterCount.get(char) === 0) {
//       return false;
//     }
//     characterCount.set(char, characterCount.get(char) - 1);
//   }
//   return true;
// };



// -------------Methode-2---------------
const isAnagram = (s, t) => {
  if (s.length !== t.length) return false;

  const charCount = {};

  for (let char of s) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  for (let char of t) {
    if (!charCount[char]) return false;

    charCount[char]--;
  }

  return true;
};
console.log(isAnagram("anagram", "nagaram"));
// isAnagram("anagram", "nagaram");

// console.log(undefined === undefined)

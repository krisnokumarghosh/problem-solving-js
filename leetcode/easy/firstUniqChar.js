// -------------Methode-1------------------

// const firstUniqChar = (s) => {
//   const CharCount = new Map();
//   for (let char of s) {
//     CharCount.set(char, (CharCount.get(char) || 0) + 1);
//   }

//   for (let i = 0; i < s.length; i++) {
//     if (CharCount.get(s[i]) === 1) {
//       return i;
//     }
//   }
//   return -1;
// };

// -----------------Methode-2----------------------

// const firstUniqChar = (s) => {
//   for (let i = 0; i < s.length; i++) {
//     if (s.indexOf(s[i]) === s.lastIndexOf(s[i])) {
//       return i;
//     }
//   }

//   return -1;
// };

const firstUniqChar = (s) => {
  const arr = new Array(26).fill(0);
  for (let char of s) {
    arr[char.charCodeAt() - 97]++;
  }

  for (let i = 0; i < s.length; i++) {
    if (arr[s.charCodeAt(i) - 97] === 1) {
      return i;
    }
  }
  return -1;
};

console.log(firstUniqChar("loveleetcode"));

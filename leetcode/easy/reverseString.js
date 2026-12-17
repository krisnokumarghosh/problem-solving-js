//--------------Methode-1(works but this violates the O(1) extra memory requirement and not replacing the main arr)------------------

// const reverseString = (s) => {
//   let reversed = [];

//   for (let i = 0; i < s.length; i++) {
//     reversed.unshift(s[i]);
//   }

//   return reversed;
// };

// ----------Methode-2(works but this violates the O(1) extra memory requirement)---------------------

// const reverseString = (s) => {
//   const replicaS = [...s];
//   for (let i = 0; i < s.length; i++) {
//     let changedIndex = replicaS.length - 1;
//     s[i] = replicaS[changedIndex];
//     replicaS.pop();
//   }

//   return s;
// };

// ------------------Methode-3------------------------------

// const reverseString = (s) => {
//   let right = s.length - 1;
//   for (let i = 0; i < s.length / 2; i++) {
//     let temp = s[i];
//     s[i] = s[right];
//     s[right] = temp;
//     right--;
//   }

//   return s;
// };

// ********************v2***************************

// const reverseString = (s) => {
//   let left = 0;
//   let right = s.length - 1;
//   while (left < right) {
//     let temp = s[left];
//     s[left] = s[right];
//     s[right] = temp;
//     left++;
//     right--;
//   }

//   return s;
// };

// ---------------------------Methode-4-------------------------

// const reverseString = (s) => {
//   let left = 0;
//   let right = s.length - 1;
//   while (left < right) {
//     [s[left], s[right]] = [s[right], s[left]];
//     left++;
//     right--;
//   }

//   return s;
// };

// -----------------Methode-4------------------------

const reverseString = (s) => {
  return s.reverse();
};

console.log(reverseString(["H", "a", "n", "n", "a", "h"]));

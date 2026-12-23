// ---------------Methode-1------------------------------

// const isPalindrome = (s) => {
//   const filterdString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
//   const reversed = filterdString.split("").reverse().join("");
//   console.log(reversed);
//   if (filterdString === reversed) {
//     return true;
//   }

//   return false;
// };

// --------------Methode-2-----------------------------------

const isPalindrome = (s) => {
  const filterdString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  let left = 0;
  let right = filterdString.length - 1;
  while (left < right) {
    if (filterdString[left] !== filterdString[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
};

console.log(isPalindrome("A man, a plan, a cafal: Panama"));

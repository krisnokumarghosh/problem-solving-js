// ------------Methode-1--------------



// const getConcatenation = (nums) => {
//   return (nums = [...nums, ...nums]);
// };



// ----------Methode-2------------

const getConcatenation = (nums) => {
  const ans = [];
  for (let i = 0; i < nums.length; i++) {
    ans[i] = nums[i]
  }

  for (let i = 0; i < nums.length; i++) {
    ans[ans.length] = nums[i]
  }

  return ans;
};

// --------------Methode-3----------------

// const getConcatenation = (nums) => {
//   const ans = [];
//   for (let i = 0; i < nums.length; i++) {
//     ans.push(nums[i]);
//   }

//   for (let i = 0; i < nums.length; i++) {
//     ans.push(nums[i]);
//   }

//   return ans;
// };


console.log(getConcatenation([1, 2, 1]));

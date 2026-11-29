// ----------------Methode-1-----------------

const buildArray = (nums) => {
  if (nums.length < 1 || nums.length > 1000) {
    return;
  }
  const ans = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0 || nums[i] >= nums.length) {
      return;
    }
    ans[i] = nums[nums[i]];
  }

  return ans;
};


// -----------Methode-2-----------------


// const buildArray = (nums) => {

//     const ans = [];
//     for (let i = 0; i < nums.length; i++) {

//         ans[i] = nums[nums[i]];
//     }

//     return ans;
// };




// buildArray([0, 2, 1, 5, 3, 4]);
console.log(buildArray([0, 2, 1, 5, 3, 4]));

// const nums = [0, 2, 1, 5, 3, 4];
// console.log(nums[nums[5]])

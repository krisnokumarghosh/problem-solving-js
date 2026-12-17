const shuffle = (nums, n) => {
  const firstNums = nums.slice(0, n);
  const lastNums = nums.slice(n, n * 2);
  for (let i = 0; i < firstNums.length; i++) {
    nums[i * 2] = firstNums[i];
  }
  nums[1] = lastNums[0];
  let setLastNumsIndex = 1;
  for (let i = 1; i < lastNums.length; i++) {
    setLastNumsIndex = setLastNumsIndex + 2;
    nums[setLastNumsIndex] = lastNums[i];
  }
  console.log(nums);
};

shuffle([1, 2, 3, 4, 4, 3, 2, 1], 4);

const findNumbers = (nums) => {
  let countEven = 0;
  for (let i = 0; i < nums.length; i++) {
    if (String(nums[i]).length % 2 === 0) {
      countEven++;
    }
  }
  return countEven;
};

// -------------Mathmetical-Solution(collected from leetcode)--------------------

// var findNumbers = function(nums) {
//     let even=0
//     for(let i=0;i<nums.length;i++){
//         let evenDigit = 0
//         let num = nums[i]
//         while(num){
//             evenDigit++
//             num=Math.floor(num/10)
//         }

//         if(evenDigit%2===0){
//             even++
//         }
//     }
//     return even
// };

findNumbers([555, 901, 482, 1771]);

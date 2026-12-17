// -------Methode-1----------



// const numberOfSteps = (num) => {
//   if (num <= 0 || num > 1000000) {
//     return ;
//   }

//   let reducedNum = num;
//   let count = 0;
//   for (i = 0; i <= reducedNum; i++) {
//     if (reducedNum % 2 === 0) {
//       reducedNum = reducedNum / 2;
//       count++;
//       i = 0;
//     } else {
//       reducedNum = reducedNum - 1;
//       count++;
//       i = 0;
//     }
//   }

//   return count;
// };

// console.log(numberOfSteps(0));


// ------------Methode-2----------------

const numberOfSteps = (num) => {
  let count = 0;
  while (num > 0) {
    if (num % 2 === 0) {
      num = num / 2;
    } else {
      num = num - 1;
    }

    count++;
  }
  return count;
};
console.log(numberOfSteps(0))
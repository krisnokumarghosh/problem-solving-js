// ---------Methode-1-----------------------------------

// const maximumWealth = (accounts) => {
//   let maxWealth = 0;
//   let currentWealth = 0;
//   for (let i = 0; i < accounts.length; i++) {
//     for (let j = 0; j < accounts[i].length; j++) {
//       currentWealth += accounts[i][j];
//     }
//     if (maxWealth < currentWealth) {
//       maxWealth = countTwo;
//       currentWealth = 0;
//     } else if (currentWealth <= maxWealth) {
//       currentWealth = 0;
//     }
//   }

//   return maxWealth;
// };

// -----------------Methode-1---polished--------------------------

// const maximumWealth = (accounts) => {
//   let maxWealth = 0;
//   let currentWealth = 0;
//   for (let i = 0; i < accounts.length; i++) {
//     for (let j = 0; j < accounts[i].length; j++) {
//       currentWealth += accounts[i][j];
//     }
//     if (maxWealth < currentWealth) {
//       maxWealth = currentWealth;
//     }
//     currentWealth = 0;
//   }

//   return maxWealth;
// };



// -----------Methode-2---------------------

const maximumWealth = (accounts) => {
  for (let i = 0; i < accounts.length; i++) {
    accounts[i] = accounts[i].reduce((sum, value) => sum + value, 0);
  }

  return Math.max(...accounts);
};

console.log(
  maximumWealth([
    [2, 8, 7],
  [7, 1, 3],
  [1, 9, 5],
  ]),
);
// maximumWealth([
//   [2, 8, 7],
//   [7, 1, 3],
//   [1, 9, 5],
// ]);

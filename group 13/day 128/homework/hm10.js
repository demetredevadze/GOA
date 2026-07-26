// 10)შექმენი ფუნქცია mergeArrays(arr1, arr2), რომელიც გააერთიანებს ორ მასივს.

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

function mergeArrays(arr1, arr2) {
  return arr1.concat(arr2)
}

const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

console.log(mergeArrays(arr1, arr2))
// 7. splice()

// შექმენი ფუნქცია removeMiddle(arr), რომელიც წაშლის შუა ელემენტს.

// const numbers = [10, 20, 30, 40, 50]

function removeMiddle(arr) {
  arr.splice(2, 1)
  return arr
}

const numbers = [10, 20, 30, 40, 50]

console.log(removeMiddle(numbers))
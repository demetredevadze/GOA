// 2. pop()

// შექმენი ფუნქცია removeLast(arr), რომელიც წაშლის ბოლო ელემენტს და დააბრუნებს მასივს.

// const fruits = ["apple", "banana", "kiwi", "orange"]

function removeLast(arr) {
  arr.pop()
  return arr
}

const fruits = ["apple", "banana", "kiwi", "orange"]

console.log(removeLast(fruits))